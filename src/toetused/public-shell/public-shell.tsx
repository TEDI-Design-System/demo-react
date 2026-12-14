import { SkipLinks } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';

import { AppHeader } from '../app-header/app-header';
import styles from './public-shell.module.scss';

interface PublicShellProps {
  children: ReactNode;
}

export const PublicShell = ({ children }: Readonly<PublicShellProps>) => (
  <div className={styles['public-shell']}>
    <SkipLinks />
    <AppHeader />
    <main id="main-content" className={styles['public-shell__main']}>
      {children}
    </main>
  </div>
);
