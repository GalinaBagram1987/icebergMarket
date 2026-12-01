'use client';
import { useTranslations } from 'next-intl';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './mapLink.module.css';

export const MapLink = () => {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations('icebergMarket'); // Хук для клиента
  // все текущие параметры url + ставим map
  const params = new URLSearchParams(searchParams.toString());
  params.set('view', 'map');

  const href = `${pathName}?${params.toString()}`;

  return (
    <Link href={href} className={styles.link} role="button">
      {/* SVG Иконка карта со складкой */}
      <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
        <line x1="9" y1="3" x2="9" y2="18" />
        <line x1="15" y1="6" x2="15" y2="21" />
      </svg>

      <span className={styles.text}>{t('showMap')}</span>
    </Link>
  );
};
