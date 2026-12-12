'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { ThemeToggle } from './ThemeToggle';
import { useSession } from '@/components/providers/SessionProvider';
import { Icon } from '@/components/ui/Icon';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user: sessionUser, loading: isLoadingSession, refresh } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const activeLanguage = i18n.resolvedLanguage?.startsWith('es') ?? i18n.language.startsWith('es') ? 'es' : 'en';

  const jumpToSection = (sectionId: string) => {
    const scrollToTarget = () => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      });
    };

    if (pathname !== '/') {
      router.push('/');
      window.setTimeout(scrollToTarget, 160);
    } else {
      scrollToTarget();
    }

    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    const response = await fetch('/api/auth/logout', { method: 'POST' }).catch(() => null);
    if (!response?.ok) { toast.error(t('login_connection_error')); return; }
    await refresh();
    toast.success(t('logout_success'));
    setIsMenuOpen(false);
    router.push('/');
    router.refresh();
  };

  const setLanguage = (languageCode: 'es' | 'en') => {
    void i18n.changeLanguage(languageCode);
  };

  const isLoggedIn = Boolean(sessionUser);
  const userLabel = sessionUser?.name ?? sessionUser?.email;

  return (<>
    <a className="skip-link" href="#main-content">{t('skip_content')}</a>
    <nav className="navbar-shell" aria-label={t('main_navigation')}>
      <div className="nav-container">
        <div className="nav-row">
          <Link href="/" className="brand" aria-label="Yellow Airline">
            <span className="brand-symbol"><Icon name="plane" /></span>
            <span className="brand-wordmark">yellow<span>airline</span><i aria-hidden="true">.</i></span>
          </Link>

          <div className="nav-desktop">
            <button type="button" className="nav-link" onClick={() => jumpToSection('inventory-section')}>
              {t('nav_flights')}
            </button>
            <button type="button" className="nav-link" onClick={() => jumpToSection('offers-section')}>{t('nav_offers')}</button>
            {isLoggedIn && <Link href="/my-bookings" className="nav-link">{t('my_bookings')}</Link>}
            <Link href="/vip" className="nav-link">Yellow Gold</Link>
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <div className="lang-switch" role="group" aria-label={t('language_selector')}>
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={activeLanguage === 'es' ? 'lang-flag lang-flag-active' : 'lang-flag'}
                aria-label="Cambiar a español"
                aria-pressed={activeLanguage === 'es'}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={activeLanguage === 'en' ? 'lang-flag lang-flag-active' : 'lang-flag'}
                aria-label="Switch to English"
                aria-pressed={activeLanguage === 'en'}
              >
                EN
              </button>
            </div>
            {isLoggedIn ? (
              <div className="nav-account">
                {!isLoadingSession && userLabel && <span className="nav-greeting">{t('greeting')}, {userLabel}</span>}
                <button onClick={handleLogout} className="cta-secondary nav-login">
                  {t('logout')}
                </button>
              </div>
            ) : (
              <div className="nav-account">
                <button onClick={() => router.push('/login')} className="cta-primary nav-login">
                  <Icon name="user" />{t('login')}
                </button>
              </div>
            )}
            <div className="nav-mobile-toggle">
              <button
                type="button"
                className="icon-button"
                onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
                aria-label={t('nav_menu')}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
              >
                <Icon name={isMenuOpen ? 'close' : 'menu'} />
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div id="mobile-navigation" className="mobile-menu-panel">
            <div className="flex flex-col gap-3">
              {!isLoadingSession && isLoggedIn && userLabel && (
                <div className="rounded-[1.25rem] border border-[var(--border-soft)] px-4 py-3 text-sm text-[var(--text-primary)]">
                  {t('greeting')}, <strong>{userLabel}</strong>
                </div>
              )}

              <button
                type="button"
                className="rounded-[1.2rem] border border-[var(--border-soft)] px-4 py-3 text-left text-sm font-bold text-[var(--text-primary)]"
                onClick={() => jumpToSection('offers-section')}
              >
                {t('nav_offers')}
              </button>

              <button
                type="button"
                className="rounded-[1.2rem] border border-[var(--border-soft)] px-4 py-3 text-left text-sm font-bold text-[var(--text-primary)]"
                onClick={() => jumpToSection('inventory-section')}
              >
                {t('nav_flights')}
              </button>

              {isLoggedIn && (
                <Link
                  href="/my-bookings"
                  className="rounded-[1.2rem] border border-[var(--border-soft)] px-4 py-3 text-sm font-bold text-[var(--text-primary)]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('my_bookings')}
                </Link>
              )}

              {isLoggedIn ? (
                <button onClick={handleLogout} className="cta-secondary">
                  {t('logout')}
                </button>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      router.push('/login');
                    }}
                    className="cta-secondary"
                  >
                    {t('login')}
                  </button>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      router.push('/vip');
                    }}
                    className="cta-primary"
                  >
                    {t('become_vip')}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  </>);
};
