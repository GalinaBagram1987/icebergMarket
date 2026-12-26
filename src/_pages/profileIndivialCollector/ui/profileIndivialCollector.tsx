'use client'

import styles from './profileIndivialCollector.module.css';
import { ProfileTabs } from '@/shared/ui/profileTabs';


export const ProfileIndividualCollector = () => {
  return (<div className='containerContent'>
    <ProfileTabs className={styles.tabsMargin} />
  </div>;) 
};
