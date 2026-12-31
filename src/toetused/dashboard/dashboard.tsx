import { Heading, Text } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useUserId } from '../session/use-user-id';
import { USERS } from '../session/users';
import { ApplicantDashboard } from './applicant/applicant-dashboard';
import styles from './dashboard.module.scss';
import { SignerDashboard } from './signer/signer-dashboard';

export const Dashboard = () => {
  const { t } = useTranslation();
  const userId = useUserId();

  const { roleId } = USERS[userId];

  if (roleId === 'applicant') return <ApplicantDashboard />;
  if (roleId === 'signer') return <SignerDashboard />;

  return (
    <div className={styles['dashboard-placeholder']}>
      <Heading element="h1">{t('toetused.title')}</Heading>
      <Text>{t('toetused.intro')}</Text>
    </div>
  );
};
