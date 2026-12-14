'use client';

import { useState } from 'react';
import { AutoTabs } from '@/features/autoTabs';
import styles from './registrationForm.module.css';
import { RegistratonForm } from './registrationForm';

export const RegistrationCollector = () => {
  const [role, setRole] = useState<1 | 2>(2);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const isFormLocked = false;
  return <div className="containerContent"></div>;
};
