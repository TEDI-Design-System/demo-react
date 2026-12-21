import type { ReactNode } from 'react';

import { ApplicationSwitch } from './application-switch';
import { DarkModeToggle } from './dark-mode-toggle';
import styles from './header-top.module.scss';

interface HeaderTopProps {
  start?: ReactNode;
}

export const HeaderTop = ({ start }: Readonly<HeaderTopProps>) => (
  <div className={styles['header-top']}>
    <div className={styles['header-top__start']}>{start}</div>
    <ApplicationSwitch />
    <div className={styles['header-top__dark-mode']}>
      <DarkModeToggle id="dark-mode" />
    </div>
  </div>
);
