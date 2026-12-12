'use client';

import { useTranslation } from 'react-i18next';
import { useTheme } from '@/hooks/useTheme';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="icon-button"
      aria-label={isDark ? t('theme_toggle_light') : t('theme_toggle_dark')}
    >
      <span className="text-base" aria-hidden="true">
        {isDark ? '☀' : '☾'}
      </span>
    </button>
  );
};
