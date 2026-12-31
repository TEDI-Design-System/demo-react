import { Heading, Text } from '@tedi-design-system/react/tedi';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { useUserId } from '../../session/use-user-id';
import { USERS } from '../../session/users';
import styles from './dashboard-greeting.module.scss';

interface DashboardGreetingProps {
  children?: ReactNode;
}

export const DashboardGreeting = ({ children }: Readonly<DashboardGreetingProps>) => {
  const { t } = useTranslation();
  const userId = useUserId();
  const [firstName] = USERS[userId].name.split(' ');

  return (
    <div className={styles['dashboard-greeting']}>
      <Heading element="h1">{t('toetused.dashboard.greeting', { firstName })}</Heading>
      {children && <Text color="secondary">{children}</Text>}
    </div>
  );
};
