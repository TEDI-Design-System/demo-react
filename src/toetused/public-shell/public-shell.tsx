import { Link } from '@tanstack/react-router';
import { isBreakpointBelow, SideNav, SkipLinks, useBreakpoint } from '@tedi-design-system/react/tedi';
import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../navigation/app-link/app-link';
import { AppHeader } from '../app-header/app-header';
import styles from './public-shell.module.scss';
import { usePublicNavigation } from './use-public-navigation';

interface PublicShellProps {
  children: ReactNode;
}

export const PublicShell = ({ children }: Readonly<PublicShellProps>) => {
  const { t } = useTranslation();
  const isMobile = isBreakpointBelow(useBreakpoint(), 'lg');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigation = usePublicNavigation();

  const links = navigation.map(({ label, hash }) => (
    <AppLink key={label} to="/toetused" hash={hash} underline={false}>
      {label}
    </AppLink>
  ));

  return (
    <div className={styles['public-shell']}>
      <SkipLinks />
      <AppHeader variant="public" menu={{ isOpen: isMenuOpen, onToggle: setIsMenuOpen }} links={links} />
      {isMobile && (
        <SideNav
          ariaLabel={t('toetused.navigation.label')}
          linkAs={Link}
          isMobileOpen={isMenuOpen}
          onMenuToggle={setIsMenuOpen}
          navItems={navigation.map(({ label, hash }) => ({ to: '/toetused', hash, children: label }))}
        />
      )}
      <main id="main-content" className={styles['public-shell__main']}>
        {children}
      </main>
    </div>
  );
};
