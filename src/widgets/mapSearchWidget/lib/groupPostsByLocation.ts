import type { PostItemProps } from '@/entities/posts/model/types';
import type { MapPointOpenFreeMap } from '@/shared/lib';

export type GroupedMapPoint = {
  id: string;
  coordinates: [number, number];
  posts: PostItemProps[];
};

export type MapPointWithPosts = MapPointOpenFreeMap & { posts: PostItemProps[] };

export const groupPostsByLocation = (posts: PostItemProps[]) => {
  const groupedPoints = new Map<string, GroupedMapPoint>();
  posts.forEach((post) => {
    if (!Array.isArray(post.coordinates) || post.coordinates.length !== 2) return null;

    const lng = Number(post.coordinates[0]);
    const lat = Number(post.coordinates[1]);

    if (isNaN(lng) || isNaN(lat)) return;

    // Округляем до 5 знаков
    const rLng = lng.toFixed(5);
    const rLat = lat.toFixed(5);

    // Ключ точки по координатам — он же уникальный pointId
    const pointId = `${rLng}_${rLat}`;
    const existing = groupedPoints.get(pointId);

    if (existing) {
      existing.posts.push(post);
    } else {
      groupedPoints.set(pointId, {
        id: pointId,
        coordinates: [Number(rLng), Number(rLat)], // Возвращаем числа для карты
        posts: [post],
      });
    }
  });

  const mapPoints: MapPointWithPosts[] = Array.from(groupedPoints.values()).map(({ id, coordinates }) => ({
    id,
    coordinates,
    posts,
  }));

  return { groupedPoints, mapPoints };
};
