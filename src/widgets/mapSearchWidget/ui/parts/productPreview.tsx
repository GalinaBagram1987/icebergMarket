'use client';

import { useTranslations } from 'next-intl';
import type { ProductPrewievProps } from '../../module/types';
import styles from './productPreview.module.css';
import { normalizeAttributePairs, isConditionPair } from '@/shared/lib';
import { getMediaUrl } from '@/shared/lib';
import { formatToHumanDate } from '@/shared/lib';
import { cn } from '@/shared/lib';
import { ShowButtonPhone } from '@/features/showPhoneButton';

/**
 * Превью карточки товара в видеет поиска
 */

const PLACEHOLDER_IMAGE = '/img/product-placeholder.jpg';

export const ProductPrewiev = ({ productData }: ProductPrewievProps) => {
  const t = useTranslations('icebergMarket');
  if (!productData) return null;

  const productTitle = productData.title;
  const price = productData.price;
  const id = productData.post_id;
  const date = formatToHumanDate(productData.posted_at);
  const views = productData.views;
  const seller = productData.author.name;
  const city = productData.address?.city;
  const address = `${productData.address?.street} ${productData.address?.house}`;
  const phone = productData.author.telephone;
  const attributes = normalizeAttributePairs(productData.attributes);
  const description = productData.description;
  const rawImages = Array.isArray(productData.images) ? productData.images : [];
  const renderImages = rawImages.map((img) => getMediaUrl(img));
  const mainImages = renderImages[0];
  const otherImages = renderImages.slice(1);

  const conditionAttr = attributes.find(isConditionPair);
  const otherAttr = conditionAttr ? attributes.filter((pair) => pair !== conditionAttr) : attributes;

  return (
    <div className={styles.previewWrapper}>
      <h2 className={styles.title}>{productTitle}</h2>
      {/*Верхний блок цена, метаанные */}
      <div className={styles.priceAndViewWrapper}>
        <p className={styles.price}>{price}р.</p>

        <div className={styles.viewDataBlock}>
          <span>
            {t('productPage.id')}
            {id}
          </span>
          <span>&middot</span>
          <span>{date}</span>
          <span>&middot</span>
          <span>
            {views} {t('productPage.views')}
          </span>
        </div>
      </div>
      {/*Срединий блок. о компании, галерея */}
      <div className={styles.centralWrapper}>
        <div className={styles.companyInfo}></div>
        <div className={styles.photoGrid}></div>
      </div>

      {/*Нижний блок, описание */}
    </div>
  );
};
