import { useSuspenseQuery } from '@tanstack/react-query';
import { Button, Col, Row } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { IconCardButton } from '../../../icon-card-button/icon-card-button';
import { dashboardQueries } from '../dashboard-queries';
import { useServiceAvailability } from './service-availability';
import { ServiceCard } from './service-card';
import styles from './service-list.module.scss';

export const MOBILE_SERVICE_COUNT = 4;

export const SERVICE_COLUMNS = { xs: 12, md: 6, xl: 4 } as const;

export const ServiceList = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const { statusWithDeadline } = useServiceAvailability();
  const { data: services } = useSuspenseQuery(dashboardQueries.services());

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
        <Button visualType="secondary" fullWidth>
          {t('toetused.allServices')}
        </Button>
      </div>
    );
  }

  return (
    <Row gutterX={4} gutterY={4}>
      {services.map((service) => (
        <Col key={service.id} {...SERVICE_COLUMNS}>
          <ServiceCard service={service} />
        </Col>
      ))}
    </Row>
  );
};
