import styles from './mapPostCard.module.css';
import type { MapPostItemProps } from '../../module/types';
import { formatPostDate } from '@/entities/lib';
import { getMediaUrl } from '@/shared/lib';

export const MapPostCard = ({ post }: { post: MapPostItemProps }) => {
  const curPostDate = formatPostDate(post.date);
  const notImg = '/img/product-placeholder.jpg';

  const baseUrl = process.env.API_ORIGIN || 'https://testback.ru';
  const imageFolder = process.env.NEXT_PUBLIC_BACKEND_IMAGE_FOLDER || '';

  const imgPage = post.title_image?.trim() ? `${baseUrl}${imageFolder}/${post.title_image.replace(/^\//, '')}` : notImg;
  const imgLink = getMediaUrl(imgPage);
  return (
    <article className={styles.postGridMap}>
      <img src={imgLink} loading="lazy" alt={`картинка для ${post.title}`} className={styles.postImgMap} />
      <div className={styles.prodDescriptionBlockMap}>
        <h2 className={styles.postTitleMap}>{post.title}</h2>
        <p className={styles.postTextMap}>{post.description}</p>
      </div>
      <div className={styles.infoBlockMap}>
        <p className={styles.priceMap}>{post.price.toLocaleString('ru-RU')}p.</p>
        <p className={styles.authorNameMap}>{post.author_name}</p>
        <p className={styles.dateMap}>{curPostDate}</p>
        <p className={styles.viewsMap}>{post.views}</p>
      </div>
    </article>
  );
};
