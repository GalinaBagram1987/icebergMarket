import type { ReactNode } from 'react';
import { cn } from '@/shared/lib';
import styles from './profileTabs.module.css';

export type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export type TabsProps = {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
};

/**
 * UI-кнопок личного кабинета
 * юр лица, менеджера, возможно физ лица
 * принимает пропсы с назанием и иконками,
 * стили и функции клик
 * возвращает компонмент, кот монтируется в ЛК
 */

export const ProfileTabs = ({ tabs, activeId, onChange, className }: TabsProps) => {
  return (
    <div className={cn(styles.btnWrapper, className)} role="tablist">
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;

        return (
          <button key={tab.id} type="button" role="tab" aria-selected={isActive} onClick={() => onChange(tab.id)} className={cn(styles.btn, isActive && styles.btnActive)}>
            {tab.icon && <span className={styles.btnIcon}>{tab.icon}</span>}
            <span className={styles.btnText}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
