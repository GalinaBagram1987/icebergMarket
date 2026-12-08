import { Map } from 'maplibre-gl';

/**
 * Слой на карту который оставит краснодарский  край
 */
export const addKrasnodarKrayMap = (map: Map) => {
  if (map.getSource('russia-mask-source')) return;
  if (map.getSource('russia-mask-source')) return;

  const worldRing: [number, number][] = [
    [-180, -85],
    [-180, 85],
    [180, 85],
    [180, -85],
    [-180, -85],
  ];

  const krasnodarBox: [number, number][] = [
    [36.5, 43.5], // Юго-запад
    [36.5, 46.5], // Северо-запад
    [41.5, 46.5], // Северо-восток
    [41.5, 43.5], // Юго-восток
    [36.5, 43.5], // Замыкаем кольцо (обязательно!)
  ];

  map.addSource('krasnodar-mask-source', {
    type: 'geojson',
    data: {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Polygon',
        coordinates: [worldRing, krasnodarBox],
      },
    },
  });

  map.addLayer({
    id: 'krasnodar-mask-layer',
    type: 'fill',
    source: 'krasnodar-mask-source',
    paint: {
      'fill-color': '#d9d9d9',
      'fill-opacity': 1,
    },
  });
};
