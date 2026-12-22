import { Col, Row, Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { MOBILE_SERVICE_COUNT, SERVICE_COLUMNS } from './service-list';
import styles from './service-list-skeleton.module.scss';

const DESKTOP_SERVICE_COUNT = 6;

const placeholders = (count: number) => Array.from({ length: count }, (_, index) => index);

export const ServiceListSkeleton = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <Skeleton label={t('toetused.dashboard.servicesLoading')} completedLabel={t('toetused.dashboard.servicesLoaded')}>
      {isMobile ? (
        <div className={styles['service-list-skeleton__buttons']}>
          {placeholders(MOBILE_SERVICE_COUNT).map((index) => (
            <Skeleton.Block key={index} height={64} />
          ))}
        </div>
      ) : (
        <Row gutterX={4} gutterY={4}>
          {placeholders(DESKTOP_SERVICE_COUNT).map((index) => (
            <Col key={index} {...SERVICE_COLUMNS}>
              <Skeleton.Block height={280} />
            </Col>
          ))}
        </Row>
      )}
    </Skeleton>
  );
};
