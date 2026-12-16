import { useSuspenseQuery } from '@tanstack/react-query';
import { Heading, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { type UserId, USERS } from '../session/users';
import styles from './dashboard.module.scss';
import type { Application } from './dashboard-api';
import { DashboardGreeting } from './dashboard-greeting';
import { DashboardNewUser } from './dashboard-new-user';
import { dashboardQueries } from './dashboard-queries';

const hasNoApplications = (applications: Application[]) => applications.length === 0;

interface ApplicantDashboardProps {
  userId: UserId;
}

const ApplicantDashboard = ({ userId }: Readonly<ApplicantDashboardProps>) => {
  const { data: isNewUser } = useSuspenseQuery({
    ...dashboardQueries.applications(userId),
    select: hasNoApplications,
  });

  if (isNewUser) return <DashboardNewUser userId={userId} />;

  return <DashboardGreeting userId={userId} />;
};

const RolePlaceholder = () => {
  const { t } = useTranslation();

  return (
    <div className={styles['dashboard-placeholder']}>
      <Heading element="h1">{t('toetused.title')}</Heading>
      <Text>{t('toetused.intro')}</Text>
    </div>
  );
};

interface DashboardProps {
  userId: UserId | null;
}

export const Dashboard = ({ userId }: Readonly<DashboardProps>) => {
  if (!userId) return null;

  return USERS[userId].roleId === 'applicant' ? <ApplicantDashboard userId={userId} /> : <RolePlaceholder />;
};
