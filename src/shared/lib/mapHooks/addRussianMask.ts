import type { Map } from 'maplibre-gl';
import type { Feature, MultiPolygon, Polygon } from 'geojson';
import russianGeoJson from './russianGeoJson.json';

/**
 * Добавляем слой на карту, который закроет мир и оставить Россию
 */

export const addRussianMask = (map: Map) => {
  console.log('1. addRussianMask вызван, source:', map.getSource('russia-mask-source'));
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
      ? feature.geometry.coordinates.map((polygon) => polygon[0] as [number, number][] | undefined).filter((ring): ring is [number, number][] => Array.isArray(ring) && ring.length >= 50)
      : feature.geometry.coordinates[0]
        ? [feature.geometry.coordinates[0] as [number, number][]]
        : [];

  const geoJsonData = {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [worldRing, ...holes],
    },
  };

  // Функция, которая безопасно добавляет источник и слой
  const addMask = () => {
    // Проверяем, что стиль точно загружен
    if (!map.isStyleLoaded()) return;
    if (map.getSource('russia-mask-source')) return;
    if (map.getLayer('russia-mask-layer')) return;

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

  // Используем style.load — гарантирует готовность стиля
  if (map.isStyleLoaded()) {
    addMask();
  } else {
    map.once('style.load', addMask);
  }
};
