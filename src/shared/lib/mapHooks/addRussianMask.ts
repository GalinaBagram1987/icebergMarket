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
  const russianRing = feature?.geometry?.coordinates?.[0] as [number, number][] | undefined;

  if (!russianRing || russianRing?.length < 4) return;
  // Внешнее кольцо на всю карту мира (по часовой стрелке)
  const worldRing: [number, number][] = [
    [-180, -85],
    [-180, 85],
    [180, 85],
    [180, -85],
    [-180, -85],
  ];

  map.addSource('russia-mask-source', {
    type: 'geojson',
    data: {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [worldRing, russianRing],
      },
    },
  });

  // Если на карте уже есть слой точек (как в useOpenFreeMapList), кладем маску строго ПОД него
  const beforeLayerId = map.getLayer('points-layer') ? 'points-layer' : undefined;

  map.addLayer(
    {
      id: 'russia-mask-layer',
      type: 'fill',
      source: 'russia-mask-source',
      paint: {
        'fill-color': '#d9d9d9',
        'fill-opacity': 1,
      },
    },
    beforeLayerId,
  );
};
