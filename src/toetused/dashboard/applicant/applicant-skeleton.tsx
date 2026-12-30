import { Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import { useIsTwoColumn } from '../../app-shell/use-is-two-column';
import styles from './applicant-skeleton.module.scss';
import layout from './dashboard-layout.module.scss';

export const ApplicantSkeleton = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const isTwoColumn = useIsTwoColumn();

  return (
    <Skeleton label={t('toetused.dashboard.loading')} completedLabel={t('toetused.dashboard.loaded')}>
      <div className={layout['dashboard-layout']}>
        <div className={styles['applicant-skeleton__greeting']}>
          <Skeleton.Block height="h1" width={40} />
          <Skeleton.Block width={80} />
        </div>
        {isTwoColumn ? (
          <div className={layout['dashboard-layout__columns']}>
            <SkeletonColumn heights={[200, 320, 280]} />
            <SkeletonColumn heights={[200, 240, 200, 360]} />
          </div>
        ) : (
          <SkeletonColumn heights={isMobile ? [200, 240, 320, 400, 360, 160] : [200, 200, 320, 240, 200, 360, 280]} />
        )}
      </div>
    </Skeleton>
  );
};

interface SkeletonColumnProps {
  heights: number[];
}

const SkeletonColumn = ({ heights }: Readonly<SkeletonColumnProps>) => (
  <div className={layout['dashboard-layout__column']}>
    {heights.map((height, index) => (
      <Skeleton.Block key={index} height={height} />
    ))}
  </div>
);
