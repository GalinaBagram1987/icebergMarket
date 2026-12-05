import styles from './parts.module.css';
import { Fragment } from 'react';
import { normalizeAttributePairs } from '@/shared/lib';

/**
 * Типы к полю атрибуты
 */

export type ProductAttributesProps = {
  attributes: any[] | null;
};

/**
 * Поле с атрибутами и их начением на странице товара
 */

export const ProductAttributes = ({ attributes }: ProductAttributesProps) => {
  if (!Array.isArray(attributes) || attributes.length === 0) {
    return null;
  }

  const normalizedPairs: [string, string][] = normalizeAttributePairs(attributes);

  return (
    <div className={styles.attributesSection}>
      <div className={styles.divider}></div>

      <dl className={styles.attributeList}>
        {normalizedPairs.map(([label, value], index) => (
          <Fragment key={`${label}-${index}`}>
            <dt className={styles.attributeLabel}>{label}:</dt>
            <dd className={styles.attributeValue}>{value}</dd>
          </Fragment>
        ))}
      </dl>

      <div className={styles.divider}></div>
    </div>
  );
};
