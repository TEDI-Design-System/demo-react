import { useSuspenseQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { AppLink } from '../../../../navigation/app-link/app-link';
import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { IconCardButton } from '../../../icon-card-button/icon-card-button';
import { useServiceAvailability } from '../../../services/service-availability';
import { ServiceGrid } from '../../../services/service-grid';
import { serviceQueries } from '../../../services/service-queries';
import styles from './service-list.module.scss';

export const MOBILE_SERVICE_COUNT = 4;

export const ServiceList = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const { statusWithDeadline } = useServiceAvailability();
  const { data: services } = useSuspenseQuery(serviceQueries.list());

  if (isMobile) {
    return (
      <div className={styles['service-list']}>
        <div className={styles['service-list__buttons']}>
          {services.slice(0, MOBILE_SERVICE_COUNT).map((service) => (
            <IconCardButton
              key={service.id}
              icon={service.icon}
              title={t(`toetused.services.${service.id}.name`)}
              description={statusWithDeadline(service)}
            />
          ))}
        </div>
        <AppLink to="/toetused/teenused" visualType="secondary" underline={false} fullWidth>
          {t('toetused.allServices')}
        </AppLink>
      </div>
    );
  }

  return <ServiceGrid services={services} />;
};
