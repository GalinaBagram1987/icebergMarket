import type { MapPostItemProps } from '../../module/types';
import styles from './mapPostsList.module.css';
import { MapPostCard } from './mapPostCard';
import { cn } from '@/shared/lib';

/**
 * Типы для списка постов
 */

type MapPostsListProps = {
  posts: MapPostItemProps[];
  onSelectProduct: (productId: string | number) => void;
};

/**
 * список постов для выдачи по карте
 */

export const MapPostList = ({ posts, onSelectProduct }: MapPostsListProps) => {
  if (posts.length === 0) {
    return null;
  }

  return (
    <ul className={styles.ulStyle}>
      {posts.map((postItem: MapPostItemProps) => (
        <li key={postItem.id} className={styles.liStyle}>
          <button type="button" onClick={() => onSelectProduct(postItem.id)} className={cn(styles.linkWrapper, styles.buttonResertStyle)}>
            <MapPostCard post={postItem} />
          </button>
        </li>
      ))}
    </ul>
  );
};
