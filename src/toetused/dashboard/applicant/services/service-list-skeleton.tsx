import { Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../../app-shell/use-is-mobile';
import { ServiceGridSkeleton } from '../../../services/service-grid-skeleton';
import { MOBILE_SERVICE_COUNT } from './service-list';
import styles from './service-list-skeleton.module.scss';

const PLACEHOLDERS = Array.from({ length: MOBILE_SERVICE_COUNT }, (_, index) => index);

export const ServiceListSkeleton = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  if (!isMobile) return <ServiceGridSkeleton />;

  return (
    <Skeleton label={t('toetused.dashboard.servicesLoading')} completedLabel={t('toetused.dashboard.servicesLoaded')}>
      <div className={styles['service-list-skeleton__buttons']}>
        {PLACEHOLDERS.map((index) => (
          <Skeleton.Block key={index} height={64} />
        ))}
      </div>
    </Skeleton>
  );
};
