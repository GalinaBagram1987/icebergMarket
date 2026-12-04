import type { PostItemProps, PostsListProps } from '../model/types';
import styles from './mapPostsList.module.css';
import { PostCard } from './postCard';

/**
 * Типы для списка постов
 */

type MapPostsListProps = {
  posts: PostItemProps[];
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
      {posts.map((postItem: PostItemProps) => (
        <li key={postItem.id} className={styles.liStyle}>
          <button type="button" onClick={() => onSelectProduct(postItem.id)} className={styles.linkWrapper}>
            <PostCard post={postItem} />
          </button>
        </li>
      ))}
    </ul>
  );
};
