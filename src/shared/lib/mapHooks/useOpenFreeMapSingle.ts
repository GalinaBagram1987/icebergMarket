'use client';

import { useEffect, useRef, useState } from 'react';
import type * as MapLibre from 'maplibre-gl';
import { UseOpenFreeMapSingleParams } from './types';
import type { LngLatBoundsLike } from 'maplibre-gl';
// import { addKrasnodarKrayMap } from './addKrasnodarMask';

const SOCHI_CENTER: [number, number] = [39.7257, 43.5855]; // long , lat
const MARKER_COLOR = '#1E88E5';
const CARTO_KEY = 'cb1_5gxk_1_06a11b6e65f6fd8933d0b22d';

const isValidCoordinates = (coords: any): coords is [number, number] => {
  if (!Array.isArray(coords) || coords.length !== 2) return false;

  const [lng, lat] = coords;

  // Долгота от -180 до 180, Широта от -90 до 90
  return typeof lng === 'number' && typeof lat === 'number' && lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90;
};
/**
 * Хук карты одиночной
 */

export const useOpenFreeMapSingle = ({ coordinates, zoom = 15 }: UseOpenFreeMapSingleParams) => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<MapLibre.Map | null>(null);
  const markerRef = useRef<MapLibre.Marker | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const validCoords = isValidCoordinates(coordinates) ? coordinates : null;
  const lng = validCoords?.[0];
  const lat = validCoords?.[1];
  const krasnodarKray: LngLatBoundsLike = [
    [36.53, 43.38], // Юго-запад (SW)
    [41.74, 46.88], // Северо-восток (NE)
  ];

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    let cancelled = false;

    const initMap = async () => {
      try {
        const maplibregl = await import('maplibre-gl');
        if (cancelled || !mapRef.current || mapInstanceRef.current) return;

        // set worker
        maplibregl.setWorkerUrl('/maplibre/maplibre-gl-worker.mjs');

        const targetCenter = validCoords ?? SOCHI_CENTER;
        //https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?

        const tileHost = ['basemaps', 'cartocdn', 'com'].join('.');
        const tilePath = ['rastertiles', 'voyager', '{z}', '{x}', '{y}.png'].join('/');

        const map = new maplibregl.Map({
          center: targetCenter,
          zoom: 12,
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

        markerRef.current = new maplibregl.Marker({ color: MARKER_COLOR }).setLngLat(targetCenter).addTo(map);

        map.on('load', () => {
          map.resize();
          setIsLoaded(true);

          // addKrasnodarKrayMap(map);
        });

        mapInstanceRef.current = map;

        const observer = new ResizeObserver(() => {
          if (mapInstanceRef.current) {
            try {
              mapInstanceRef.current.resize();
            } catch (error) {
              console.error('Ошибка при resize карты:', error);
            }
          }
        });
        observer.observe(mapRef.current);
        observerRef.current = observer;
      } catch (error) {
        console.error('Ошибка при инициализации карты:', error);
      }
    };

    initMap();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coordinates?.[0], coordinates?.[1]]);

  // Обновляем маркер и центр только при получении ВАЛИДНЫХ чисел lng/lat
  useEffect(() => {
    console.log('Хук обновления. Координаты:', { lng, lat, isLoaded: !!mapInstanceRef.current });
    if (typeof lng !== 'number' || typeof lat !== 'number') return;
    if (!mapInstanceRef.current || !markerRef.current) return;

    markerRef.current.setLngLat([lng, lat]);
    mapInstanceRef.current.flyTo({
      center: [lng, lat],
      zoom: 14, // ваш текущий zoom
      duration: 800, // плавная анимация
    });
  }, [lng, lat]);
  // очистка при размонтироании
  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      markerRef.current?.remove();
      markerRef.current = null;
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      setIsLoaded(false);
    };
  }, []);

  useEffect(() => {
    if (typeof lng !== 'number' || typeof lat !== 'number') return;
    if (!mapInstanceRef.current || !markerRef.current) return;

    markerRef.current.setLngLat([lng, lat]);

    // Небольшая задержка, чтобы resize успел сработать
    const timer = setTimeout(() => {
      mapInstanceRef.current?.flyTo({
        center: [lng, lat],
        zoom: 15,
        duration: 800,
      });
    }, 200);

    return () => clearTimeout(timer);
  }, [lng, lat]);

  return { mapRef, isLoaded };
};
