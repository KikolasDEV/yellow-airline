'use client';

import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/ui/Icon';

export function AuthIntro({ register = false }: { register?: boolean }) {
  const { t } = useTranslation();
  return <section className="auth-intro">
    <span className="auth-intro-mark"><Icon name="plane" /></span>
    <p className="eyebrow">Yellow Gold</p>
    <h1>{t(register ? 'vip_headline' : 'login_headline')}</h1>
    <p>{t(register ? 'vip_copy' : 'login_copy')}</p>
  </section>;
}
