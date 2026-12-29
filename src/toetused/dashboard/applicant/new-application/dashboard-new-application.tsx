import { useSuspenseQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../../../navigation/app-link/app-link';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { IconCardButton } from '../../../icon-card-button/icon-card-button';
import type { Service } from '../../../services/service';
import { useServiceAvailability } from '../../../services/service-availability';
import { serviceQueries } from '../../../services/service-queries';
import { DashboardSectionCard } from '../../dashboard-section-card';
import styles from './dashboard-new-application.module.scss';

const SHOWN_COUNT = 3;

const selectOpen = (services: Service[]) =>
  services.filter(({ availability }) => availability === 'open').slice(0, SHOWN_COUNT);

export const DashboardNewApplication = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <DashboardSectionCard
      title={t('toetused.dashboard.newApplication.title')}
      skeletonHeight={240}
      action={
        <AppLink to="/toetused/teenused" underline={false} iconRight={isMobile ? undefined : 'arrow_forward'}>
          {t(isMobile ? 'toetused.allServices' : 'toetused.dashboard.showAll')}
        </AppLink>
      }
    >
      <NewApplicationList />
    </DashboardSectionCard>
  );
};

const NewApplicationList = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const { statusWithDeadline } = useServiceAvailability();
  const { data: services } = useSuspenseQuery({ ...serviceQueries.list(), select: selectOpen });

  return (
    <div className={styles['dashboard-new-application']}>
      {services.map((service) => (
        <IconCardButton
          key={service.id}
          icon={service.icon}
          title={t(`toetused.services.${service.id}.name`)}
          description={statusWithDeadline(service)}
          actionLabel={isMobile ? undefined : t('toetused.dashboard.newApplication.start')}
        />
      ))}
    </div>
  );
};
