'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import styles from './parts.module.css';

export const CloseMapButton = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleCloseMap = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('view'); // убираем ?view=map, возвращаемся к обычному списку
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  return (
    <button type="button" onClick={handleCloseMap} className={styles.closeMapBtn}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
};
