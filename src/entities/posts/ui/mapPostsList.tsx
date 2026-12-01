import type { PostItemProps, PostsListProps } from '../model/types';
import styles from './mapPostsList.module.css';
import { PostCard } from './postCard';
import Link from 'next/link';

export const MapPostList = ({ postsData }: { postsData: PostsListProps }) => {
  const actualPosts = postsData.posts;
  return (
    <ul className={styles.ulStyle}>
      {actualPosts.map((postItem: PostItemProps) => (
        <li key={postItem.id} className={styles.liStyle}>
          <Link href={`/product/${postItem.id}`} className={styles.linkWrapper}>
            <PostCard post={postItem} />
          </Link>
        </li>
      ))}
    </ul>
  );
};
