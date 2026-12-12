'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="content-width">
        <div className="footer-grid">
          <div>
            <Link href="/" className="brand footer-brand" aria-label="Yellow Airline"><span className="brand-symbol"><Icon name="plane" /></span><span className="brand-wordmark">yellow<span>airline</span><i aria-hidden="true">.</i></span></Link>
            <p className="footer-tagline">{t('footer_tagline')}</p>
            <p className="footer-copy">{t('layout_footer_copy')}</p>
          </div>
          <nav className="footer-links" aria-label={t('footer_explore')}>
            <p className="footer-label">{t('footer_explore')}</p>
            <Link href="/#inventory-section">{t('nav_flights')}</Link>
            <Link href="/#offers-section">{t('nav_offers')}</Link>
            <Link href="/my-bookings">{t('my_bookings')}</Link>
          </nav>
          <nav className="footer-links" aria-label="Yellow Gold">
            <p className="footer-label">Yellow Gold</p>
            <Link href="/vip">{t('join_vip_cta')}</Link>
            <Link href="/login">{t('login')}</Link>
            <span className="footer-small">{t('footer_account_copy')}</span>
          </nav>
        </div>
        <div className="footer-bottom"><span>© 2026 Yellow Airline</span><span className="footer-signoff">{t('footer_signoff')}<Icon name="plane" /></span></div>
      </div>
    </footer>
  );
};
