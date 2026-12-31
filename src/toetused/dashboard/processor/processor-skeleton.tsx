import { Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import layout from '../queue-layout.module.scss';
import styles from './processor-layout.module.scss';

const CARD_COUNT = 4;

export const ProcessorSkeleton = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  return (
    <Skeleton label={t('toetused.dashboard.loading')} completedLabel={t('toetused.dashboard.loaded')}>
      <div className={layout['queue-layout']}>
        <div className={layout['queue-layout__heading']}>
          <Skeleton.Block height="h1" width={40} />
          <Skeleton.Block width={80} />
        </div>
        <div className={`${layout['queue-layout__summary']} ${layout['queue-layout__summary--four-columns']}`}>
          {Array.from({ length: CARD_COUNT }, (_, index) => (
            <Skeleton.Block key={index} height={68} />
          ))}
        </div>
        <Skeleton.Block height={isMobile ? 1650 : 800} />
        {!isMobile && (
          <div className={styles['processor-layout__lower']}>
            <Skeleton.Block height={560} />
            <Skeleton.Block height={224} />
          </div>
        )}
      </div>
    </Skeleton>
  );
};
