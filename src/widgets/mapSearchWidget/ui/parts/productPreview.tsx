'use client';

import { useTranslations } from 'next-intl';
import type { ProductPrewievProps } from '../../module/types';
import styles from './productPreview.module.css';
import { normalizeAttributePairs, isConditionPair } from '@/shared/lib';
import { getMediaUrl } from '@/shared/lib';
import { formatToHumanDate } from '@/shared/lib';
import { cn } from '@/shared/lib';
import { ShowButtonPhone } from '@/features/showPhoneButton';
import { useRouter } from 'next/navigation';
import { Fragment } from 'react';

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
  const mainImage = renderImages[0];
  const otherImages = renderImages.slice(1);

  const conditionAttr = attributes.find(isConditionPair);
  const otherAttr = conditionAttr ? attributes.filter((pair) => pair !== conditionAttr) : attributes;

  const router = useRouter();

  const handleOpenProductPage = () => {
    router.push(`/product/${id}`);
  };

  const lines = description
    .split('.')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div
      className={styles.previewWrapper}
      onClick={handleOpenProductPage}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenProductPage();
        }
      }}
    >
      <h2 className={styles.title}>{productTitle}</h2>
      {/*Верхний блок цена, метаанные */}

      <div className={styles.metaDataBlock}>
        <span>
          {t('productPage.id')}
          {id}
        </span>
        <span>&middot;</span>
        <span>{date}</span>
        <span>&middot;</span>
        <span>{t('productPage.views', { count: views })}</span>
      </div>

      {/*Срединий блок. о компании, галерея */}
      <div className={styles.centralWrapper}>
        <div className={styles.companyInfo}>
          <p className={styles.price}>{price}р.</p>
          <p className={styles.seller}>{seller}</p>
          <p className={cn(styles.companyInfoTextElement, styles.city)}>{city}</p>
          <p className={cn(styles.companyInfoTextElement, styles.address)}>{address}</p>

          <div className={styles.phoneButton} onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <ShowButtonPhone phone={phone} />
          </div>

          {conditionAttr && (
            <div className={styles.stateGroup}>
              <p className={styles.companyInfoTextElement}>{conditionAttr[0]}</p>
              <p className={styles.companyInfoTextElement}>{conditionAttr[1]}</p>
            </div>
          )}
          <div className={styles.attributesGroup}>
            {otherAttr.map(([key, val], index) => (
              <Fragment key={`${key}-${index}`}>
                <p className={styles.companyInfoTextElement}>{key}</p>
                <p className={styles.companyInfoTextElement}>{val}</p>
              </Fragment>
            ))}
          </div>
        </div>
        <div className={styles.photoGrid}>
          {renderImages && (
            <>
              <img src={mainImage} className={cn(styles.mainPhoto, styles.allPhoto)} alt={`Фото товара ${productTitle}`} />
              {otherImages.map((imgUrl, index) => (
                <img key={`${imgUrl}-${index}`} src={imgUrl} className={cn(styles.allPhoto, styles.smallPhoto)} alt={`Фото товара ${productTitle} — ${index + 2}`} />
              ))}
            </>
          )}
          {!renderImages && <img src={PLACEHOLDER_IMAGE} className={cn(styles.mainPhoto, styles.allPhoto)} alt={`Фото товара ${productTitle}`} />}
        </div>
      </div>

      {/*Нижний блок, описание */}
      <div className={styles.descriptionWrapper}>
        {lines.map((line, index) => (
          <p key={index} className={styles.descriptionText}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};
