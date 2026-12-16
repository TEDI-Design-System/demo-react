import { Card, EmptyState, Heading } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../app-shell/use-is-mobile';
import type { UserId } from '../session/users';
import { DashboardGreeting } from './dashboard-greeting';
import styles from './dashboard-new-user.module.scss';
import { DashboardSection } from './dashboard-section';
import { ServiceList } from './services/service-list';
import { ServiceListSkeleton } from './services/service-list-skeleton';

interface DashboardNewUserProps {
  userId: UserId;
}

export const DashboardNewUser = ({ userId }: Readonly<DashboardNewUserProps>) => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <div className={styles['dashboard-new-user']}>
      <DashboardGreeting userId={userId}>{t('toetused.dashboard.newUser.lead')}</DashboardGreeting>
      <Card>
        <Card.Content>
          <EmptyState
            type="inside"
            size={isMobile ? 'small' : 'default'}
            icon={{ name: 'description', color: 'tertiary' }}
          >
            {t('toetused.dashboard.newUser.empty')}
          </EmptyState>
        </Card.Content>
      </Card>
      <Heading element="h2" modifiers="h3">
        {t('toetused.dashboard.newUser.servicesTitle')}
      </Heading>
      <DashboardSection fallback={<ServiceListSkeleton />} errorTitle={t('toetused.dashboard.servicesError')}>
        <ServiceList />
      </DashboardSection>
    </div>
  );
};
