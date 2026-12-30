import type { GetAdsByIdsRequest, GetAdsByIdsResponse } from './types';
import { catalogRequest } from '../catalog';

export const getAdsByIds = async ({ ids }: GetAdsByIdsRequest): Promise<GetAdsByIdsResponse> => {
  if (ids.length === 0) {
    return { posts: [] };
  }

  const posts = await Promise.all(ids.map((id) => catalogRequest.getIdData({ post_id: id })));

  return { posts };
};
