import type { ReactNode } from 'react';
import { FiStar } from 'react-icons/fi';
import styles from './profileAdCard.module.css';

export type ProfileAdCardProps = {
  id: string;
  title: string;
  description: string;
  price: number;
  sellerName: string;
  dateLabel: string;
  viewsCount: number;
  imgLink?: string | null;

  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
};

/**
 * Один элемент из списков: избранное, мои объявления
 * в личных кабинетах юр лица, менеджера, ? частное лицо
 */

export const ProfileAdCard = ({ id, title, description, price, sellerName, dateLabel, viewsCount, imgLink, isFavorite, onToggleFavorite }: ProfileAdCardProps) => {
  return (
    <article className={styles.postGrid}>
      <img src={imgLink || '/img/product-placeholder.jpg'} loading="lazy" alt={`картинка для ${title}`} className={styles.postImg} />

      <div className={styles.prodDescriptionBlock}>
        <h2 className={styles.postTitle}>{title}</h2>
        <p className={styles.postText}>{description}</p>
      </div>
      <div className={styles.infoBlock}>
        <p className={styles.price}>{price.toLocaleString('ru-RU')}p.</p>
        <p className={styles.authorName}>{sellerName}</p>
        <p className={styles.date}>{dateLabel}</p>
        <p className={styles.views}>{viewsCount}</p>
      </div>
      {isFavorite && (
        <button type="button" className={styles.favoriteBtn} onClick={() => onToggleFavorite?.(id)} aria-label="Убрать из избранного">
          <FiStar />
        </button>
      )}
    </article>
  );
};
