import { Heading, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useUserId } from '../session/use-user-id';
import { USERS } from '../session/users';
import { ApplicantDashboard } from './applicant/applicant-dashboard';
import styles from './dashboard.module.scss';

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
