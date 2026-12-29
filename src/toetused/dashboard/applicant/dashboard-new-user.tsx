import { Card, EmptyState, Heading } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { AsyncSection } from '../../async-section/async-section';
import { DashboardGreeting } from './dashboard-greeting';
import styles from './dashboard-new-user.module.scss';
import { ServiceList } from './services/service-list';
import { ServiceListSkeleton } from './services/service-list-skeleton';

export const DashboardNewUser = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <div className={styles['dashboard-new-user']}>
      <DashboardGreeting>{t('toetused.dashboard.newUser.lead')}</DashboardGreeting>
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
      <AsyncSection fallback={<ServiceListSkeleton />} errorTitle={t('toetused.dashboard.servicesError')}>
        <ServiceList />
      </AsyncSection>
    </div>
  );
};
