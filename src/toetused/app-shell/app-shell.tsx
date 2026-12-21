import { Link, useMatchRoute } from '@tanstack/react-router';
import { FloatingButton, SideNav, SkipLinks } from '@tedi-design-system/react/tedi';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AppHeader } from '../app-header/app-header';
import { useSession } from '../session/use-session';
import styles from './app-shell.module.scss';
import { MaintenanceBanner } from './maintenance-banner';
import { SessionExpiry } from './session-expiry';
import { useIsMobile } from './use-is-mobile';

interface AppShellProps {
  children: ReactNode;
}

export const AppShell = ({ children }: Readonly<AppShellProps>) => {
  const { t } = useTranslation();
  const matchRoute = useMatchRoute();
  const isMobile = useIsMobile();
  const { session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className={styles['app-shell']}>
      <SkipLinks />
      <AppHeader menu={{ isOpen: isMenuOpen, onToggle: setIsMenuOpen }} />
      <MaintenanceBanner />
      <div className={styles['app-shell__body']}>
        <SideNav
          className={styles['app-shell__nav']}
          ariaLabel={t('toetused.navigation.label')}
          linkAs={Link}
          isMobileOpen={isMenuOpen}
          onMenuToggle={setIsMenuOpen}
          navItems={[
            {
              to: '/toetused/toolaud',
              icon: 'dashboard',
              isActive: !!matchRoute({ to: '/toetused/toolaud' }),
              children: t('toetused.navigation.dashboard'),
            },
          ]}
        />
        <main id="main-content" className={styles['app-shell__main']}>
          {children}
        </main>
      </div>
      {/* Placeholder until the help content exists */}
      <FloatingButton
        className={isMobile ? undefined : styles['app-shell__help']}
        visualType="secondary"
        axis={isMobile ? 'horizontal' : 'vertical'}
        placement={{ vertical: isMobile ? 'bottom' : 'top', horizontal: 'right' }}
        offset={isMobile ? undefined : { top: '50%' }}
      >
        {t('shell.help')}
      </FloatingButton>
      {session && <SessionExpiry />}
    </div>
  );
};
