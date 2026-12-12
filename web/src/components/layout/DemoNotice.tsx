'use client';

import { useTranslation } from 'react-i18next';
import { useDemoMode } from '@/components/providers/DemoModeProvider';

export const DemoNotice = ({ compact = false }: { compact?: boolean }) => {
  const { t } = useTranslation();
  const enabled = useDemoMode();
  if (!enabled) return null;
  return <p className={compact ? 'payment-clarification' : 'payment-clarification p-4'}>{t('demo_copy')}</p>;
};
