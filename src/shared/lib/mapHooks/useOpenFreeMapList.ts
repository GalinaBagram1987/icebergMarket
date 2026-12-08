'use client';

import { useEffect, useRef, useState } from 'react';
import type * as MapLibre from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { UseOpenFreeMapListParams } from './types';
import type { MapPointOpenFreeMap } from './types';

// import { addRussianMask } from './addRussianMask';
import type { LngLatBoundsLike } from 'maplibre-gl';

/**
 * Дефолтные координаты и настройки
 */

const SOCHI_CENTER: [number, number] = [39.7257, 43.5855]; // long , lat
const MARKER_COLOR = '#1E88E5';
const ACTIVE_MARKER_COLOR = '#E53935';
const CARTO_KEY = 'cb1_5gxk_1_06a11b6e65f6fd8933d0b22d';
const krasnodarKray: LngLatBoundsLike = [
  [36.53, 43.38], // Юго-запад (SW)
  [41.74, 46.88], // Северо-восток (NE)
];

/**
 * Вспомогательная функция: превращает массив точек в GeoJSON для MapLibre
 */

const buildPointsGeoJSON = (points: MapPointOpenFreeMap[], activePointId: string | number | null) => ({
  type: 'FeatureCollection' as const,
  features: points
    .filter((p) => Array.isArray(p.coordinates) && p.coordinates.length === 2 && typeof p.coordinates[0] === 'number' && typeof p.coordinates[1] === 'number')
    .map((point) => ({
      type: 'Feature' as const,
      geometry: {
        type: 'Point' as const,
        coordinates: point.coordinates,
      },
      properties: {
        id: String(point.id),
        isActive: String(point.id) === String(activePointId),
      },
    })),
});

/**
 * Хук инициализации карт для поиска по карте
 * выдает список точек на карте
 * есть клик по точке. посдветка активной точки
 */

export const useOpenFreeMapList = ({ points, activePointId = null, defaultCenter = SOCHI_CENTER, isSplitView, onPointClick, onMapClick, zoom = 12 }: UseOpenFreeMapListParams) => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<MapLibre.Map | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const pointsRef = useRef(points);
  pointsRef.current = points;

  const activeIdRef = useRef(activePointId);
  activeIdRef.current = activePointId;

  const callbacksRef = useRef({ onPointClick, onMapClick });
  callbacksRef.current = { onPointClick, onMapClick };

  // 1. Создание, настройка и очистка карты в одном цикле
  useEffect(() => {
    const container = mapRef.current;
    if (!container) return;

    let cancelled = false;

    const initMap = async () => {
      try {
        const maplibregl = await import('maplibre-gl');
        if (cancelled || !mapRef.current) return;
        // set worker
        maplibregl.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs');

        const initialCenter = pointsRef.current.length > 0 ? pointsRef.current[0].coordinates : defaultCenter;

        const tileHost = ['basemaps', 'cartocdn', 'com'].join('.');
        const tilePath = ['rastertiles', 'voyager', '{z}', '{x}', '{y}.png'].join('/');

        const map = new maplibregl.Map({
          center: initialCenter,
          zoom,
          minZoom: 3,
          maxZoom: 19,
          container: mapRef.current,
          maxBounds: krasnodarKray,
          style: {
            version: 8,
            sources: {
              osm: {
                type: 'raster',
                tiles: [`https://${tileHost}/${tilePath}?key=${CARTO_KEY}`],
                tileSize: 256,
                maxzoom: 19,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>',
              },
            },
            layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
          },
        });

        map.addControl(new maplibregl.NavigationControl(), 'bottom-right');

        map.on('load', () => {
          if (cancelled) return;

          map.addSource('points-source', {
            type: 'geojson',
            data: buildPointsGeoJSON(pointsRef.current, activeIdRef.current),
          });

          map.addLayer({
            id: 'points-layer',
            type: 'circle',
            source: 'points-source',
            paint: {
              'circle-radius': ['case', ['get', 'isActive'], 11, 8],
              'circle-color': ['case', ['get', 'isActive'], ACTIVE_MARKER_COLOR, MARKER_COLOR],
              'circle-stroke-width': 2.5,
              'circle-stroke-color': '#ffffff',
            },
          });

          // addRussianMask(map);

          map.on('click', 'points-layer', (e) => {
            const feature = e.features?.[0];
            const id = feature?.properties?.id;
            if (id !== undefined && callbacksRef.current.onPointClick) {
              callbacksRef.current.onPointClick(String(id));
            }
          });

          map.on('click', (e) => {
            const clickedFeatures = map.queryRenderedFeatures(e.point, {
              layers: ['points-layer'],
            });
            if (clickedFeatures.length === 0 && callbacksRef.current.onMapClick) {
              callbacksRef.current.onMapClick();
            }
          });

          map.on('mouseenter', 'points-layer', () => {
            map.getCanvas().style.cursor = 'pointer';
          });
          map.on('mouseleave', 'points-layer', () => {
            map.getCanvas().style.cursor = '';
          });
          map.resize();
          setIsLoaded(true);
        });

        mapInstanceRef.current = map;

        const observer = new ResizeObserver(() => {
          mapInstanceRef.current?.resize();
        });
        observer.observe(container);
        observerRef.current = observer;
      } catch (error) {
        console.error('Ошибка при инициализации карты:', error);
      }
    };

    initMap();

    return () => {
      cancelled = true;
      observerRef.current?.disconnect();
      observerRef.current = null;
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      setIsLoaded(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. Обновление точек и камеры при изменении points, activePointId или готовности карты
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !isLoaded) return;

    const source = map.getSource('points-source') as MapLibre.GeoJSONSource | undefined;
    if (!source) return;

    const geojson = buildPointsGeoJSON(points, activePointId);
    console.log('Данные, которые уходят в карту:', geojson);
    console.log('Исходный массив points:', points);

    // Всегда обновляем данные источника
    source.setData(buildPointsGeoJSON(points, activePointId));

    // Логика управления камерой
    if (activePointId !== null) {
      const active = points.find((p) => String(p.id) === String(activePointId));
      if (active) {
        map.flyTo({ center: active.coordinates, zoom: Math.max(map.getZoom(), 14) });
      }
    } else if (points.length > 0) {
      // Если ничего не выбрано, но точки есть — подгоняем камеру
      if (points.length === 1) {
        map.flyTo({ center: points[0].coordinates, zoom: 14 });
      } else {
        const lngs = points.map((p) => p.coordinates[0]);
        const lats = points.map((p) => p.coordinates[1]);

        const bounds: [[number, number], [number, number]] = [
          [Math.min(...lngs), Math.min(...lats)], // Юго-западный угол (min Lng, min Lat)
          [Math.max(...lngs), Math.max(...lats)], // Северо-восточный угол (max Lng, max Lat)
        ];

        map.fitBounds(bounds, { padding: 50, maxZoom: 15 });
      }
    }
  }, [points, activePointId, isLoaded]);
  // 3. Пересчёт размеров при переключении split-view
  useEffect(() => {
    mapInstanceRef.current?.resize();
  }, [isSplitView]);

  return { mapRef, isLoaded };
};
