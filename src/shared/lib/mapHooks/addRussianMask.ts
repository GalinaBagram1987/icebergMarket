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
  const holes: [number, number][][] = [];

  const processRing = (ring: any) => {
    // Кольцо должно быть массивом, минимум 4 точки (треугольник + замыкание)
    if (!Array.isArray(ring) || ring.length < 50) return;

    const first = ring[0];
    const last = ring[ring.length - 1];

    // Первая и последняя точки должны совпадать
    if (!Array.isArray(first) || !Array.isArray(last) || first[0] !== last[0] || first[1] !== last[1]) return;

    // Все координаты должны быть числами
    const isValid = ring.every((pt: any) => Array.isArray(pt) && typeof pt[0] === 'number' && typeof pt[1] === 'number');

    if (isValid) holes.push(ring as [number, number][]);
  };

  if (feature.geometry.type === 'MultiPolygon') {
    feature.geometry.coordinates.forEach((polygon) => {
      if (polygon[0]) processRing(polygon[0]);
    });
  } else if (feature.geometry.type === 'Polygon') {
    if (feature.geometry.coordinates[0]) processRing(feature.geometry.coordinates[0]);
  }

  if (holes.length === 0) {
    console.warn('Маска не добавлена: не найдено валидных колец для России');
    return;
  }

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
