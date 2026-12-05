import type { ProductPrewievProps } from '../../module/types';
import styles from './productPreview.module.css';
import { normalizeAttributes } from '@/shared/lib';

/**
 * Превью карточки товара в видеет поиска
 */

export const ProductPrewiev = ({ productData }: ProductPrewievProps) => {
  if (!productData) return null;

  const product = productData.title;
  const price = productData.price;
  const id = productData.post_id;
  const date = productData.posted_at;
  const views = productData.views;
  const seller = productData.author.name;
  const city = productData.address?.city;
  const address = `${productData.address?.street} ${productData.address?.house}`;
  const attributes = normalizeAttributes(productData.attributes);
  const description = productData.description;
  const images = productData.images.slice(0, 3);
};
