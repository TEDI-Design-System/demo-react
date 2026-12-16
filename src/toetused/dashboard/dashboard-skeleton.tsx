import { Col, Row, Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import styles from './dashboard-skeleton.module.scss';

export const DashboardSkeleton = () => {
  const { t } = useTranslation();

  return (
    <Skeleton label={t('toetused.dashboard.loading')} completedLabel={t('toetused.dashboard.loaded')}>
      <Row gutterX={4} gutterY={4}>
        <Col xs={12} lg={8}>
          <div className={styles['dashboard-skeleton__column']}>
            <div className={styles['dashboard-skeleton__greeting']}>
              <Skeleton.Block height="h1" width={40} />
              <Skeleton.Block width={80} />
            </div>
            <Skeleton.Block height={200} />
            <Skeleton.Block height={320} />
            <Skeleton.Block height={280} />
          </div>
        </Col>
        <Col xs={12} lg={4}>
          <div className={styles['dashboard-skeleton__column']}>
            <Skeleton.Block height={200} />
            <Skeleton.Block height={240} />
            <Skeleton.Block height={200} />
            <Skeleton.Block height={360} />
          </div>
        </Col>
      </Row>
    </Skeleton>
  );
};
