'use client';

import { useTranslation } from 'react-i18next';
import { useDemoMode } from '@/components/providers/DemoModeProvider';

export const DemoNotice = ({ compact = false }: { compact?: boolean }) => {
  const { t } = useTranslation();
  const enabled = useDemoMode();
  if (!enabled) return null;
  if (compact) return <p className="border-l-2 border-[var(--accent)] pl-3 text-sm text-[var(--text-primary)]">{t('demo_copy')}</p>;
  return <aside aria-label={t('demo_title')} className="mb-6 flex flex-col gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-strong)] px-5 py-4 text-[var(--text-primary)] sm:flex-row sm:items-center sm:gap-4">
    <span className="w-fit shrink-0 rounded-md bg-[var(--accent)] px-2 py-1 text-[0.65rem] font-black tracking-[0.15em] text-slate-950">DEMO</span>
    <div><p className="text-sm font-bold">{t('demo_title')}</p><p className="mt-1 text-sm">{t('demo_copy')}</p></div>
  </aside>;
};
