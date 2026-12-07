import type { Map } from 'maplibre-gl';
import type { Feature, MultiPolygon, Polygon } from 'geojson';
import russianGeoJson from './russianGeoJson.json';

/**
 * Добавляем слой на карту, который закроет мир и оставить Россию
 */

export const addRussiaMask = (map: Map, beforeLayerId?: string) => {
  // Защита от повторного добавления при ре-рендере
  if (map.getSource('russia-mask-source')) return;

  const feature = russianGeoJson.features[0] as Feature<Polygon | MultiPolygon>;
  if (!feature?.geometry) return;
  // Внешнее кольцо на всю карту мира (по часовой стрелке)
  const worldRing: [number, number][] = [
    [-180, -85],
    [-180, 85],
    [180, 85],
    [180, -85],
    [-180, -85],
  ];

  // Вырезаем все контуры России как «дырки» (внутренние кольца)
  const holes: [number, number][][] =
    feature.geometry.type === 'MultiPolygon'
      ? feature.geometry.coordinates.map((polygon) => polygon[0] as [number, number][] | undefined).filter((ring): ring is [number, number][] => Array.isArray(ring) && ring.length > 0)
      : feature.geometry.coordinates[0]
        ? [feature.geometry.coordinates[0] as [number, number][]]
        : [];

  map.addSource('russia-mask-source', {
    type: 'geojson',
    data: {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [worldRing, ...holes],
      },
    },
  });

  // располагаем слой поверх имеющиеся карты
  map.addLayer({
    id: 'russia-mask-layer',
    type: 'fill',
    source: 'russia-mask-source',
    paint: {
      'fill-color': '#d9d9d9',
      'fill-opacity': 1,
    },
  });
};
