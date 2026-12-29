import { Col, Row, Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { SERVICE_COLUMNS } from './service-grid';

const PLACEHOLDERS = [0, 1, 2, 3, 4, 5];

export const ServiceGridSkeleton = () => {
  const { t } = useTranslation();

  return (
    <Skeleton label={t('toetused.dashboard.servicesLoading')} completedLabel={t('toetused.dashboard.servicesLoaded')}>
      <Row gutterX={4} gutterY={4}>
        {PLACEHOLDERS.map((index) => (
          <Col key={index} {...SERVICE_COLUMNS}>
            <Skeleton.Block height={280} />
          </Col>
        ))}
      </Row>
    </Skeleton>
  );
};
