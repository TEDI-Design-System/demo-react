import { useSuspenseQuery } from '@tanstack/react-query';
import { Heading, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useUserId } from '../session/use-user-id';
import { USERS } from '../session/users';
import styles from './dashboard.module.scss';
import { DashboardActive } from './dashboard-active';
import type { Application } from './dashboard-api';
import { DashboardNewUser } from './dashboard-new-user';
import { dashboardQueries } from './dashboard-queries';

const hasNoApplications = (applications: Application[]) => applications.length === 0;

export const Dashboard = () => {
  const { t } = useTranslation();
  const userId = useUserId();

  if (USERS[userId].roleId === 'applicant') return <ApplicantDashboard />;

  return (
    <div className={styles['dashboard-placeholder']}>
      <Heading element="h1">{t('toetused.title')}</Heading>
      <Text>{t('toetused.intro')}</Text>
    </div>
  );
};

const ApplicantDashboard = () => {
  const userId = useUserId();
  const { data: isNewUser } = useSuspenseQuery({
    ...dashboardQueries.applications(userId),
    select: hasNoApplications,
  });

  return isNewUser ? <DashboardNewUser /> : <DashboardActive />;
};
