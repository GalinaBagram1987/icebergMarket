'use client';

import { useTranslations } from 'next-intl';
import { useState, useRef, useEffect } from 'react';
import { ShowButtonPhone } from '@/features/showPhoneButton';
import styles from './firstCompanyInfo.module.css';
import { MapModalSingle } from '@/shared/lib';

/**
 * Типы к первому инфо-блоку о компании на странице товара
 */
export type FirstCompanyInfoProps = {
  productSeller: string;
  address?: {
    city?: string;
    street?: string;
    house?: string;
  };
  telephone: string;
  coordinates?: [number, number]; // [longitude, latitude] - for maplibre
  onMapClick?: () => void;
  className?: string;
};

/**
 * Первый инфо блок о компании на странице товара
 */

export const FirstCompanyInfo = ({ productSeller, address, telephone, coordinates, onMapClick }: FirstCompanyInfoProps) => {
  const t = useTranslations('icebergMarket');

  const seller = productSeller;
  const city = address?.city || '';
  const street = [address?.street, address?.house].filter(Boolean).join(' ');
  const phone = telephone;

  const [openMap, setIsOpenMap] = useState<boolean>(false);

  const handleOpenMap = async () => {
    console.log('Открываем модалку с координатами:', coordinates);
    setIsOpenMap(true);
  };
  const handleCloseMap = () => setIsOpenMap(false);

  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (containerRef.current) {
      console.log(containerRef.current.getBoundingClientRect());
    }
  }, []);

  return (
    <div className={styles.fComWrapper}>
      <span className={styles.fCompSeller}>{seller}</span>
      <span className={styles.fCompCity}>{city}</span>
      <div className={styles.streetMapWrapper}>
        <span className={styles.fCompStreet}>{street}</span>
        <span className={styles.linkForMap} onClick={handleOpenMap}>
          {t('productPage.showMap')}
        </span>
      </div>
      <ShowButtonPhone className={styles.fcompShowButton} phone={phone} />

      {/* 
        Рендерим модалку ТОЛЬКО когда openMap === true.
      */}
      {openMap && <MapModalSingle isOpen={openMap} onClose={handleCloseMap} coordinates={coordinates ?? null} />}
    </div>
  );
};
