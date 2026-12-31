import { Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

import { useIsMobile } from '../../app-shell/use-is-mobile';
import layout from './signer-layout.module.scss';

export const SignerSkeleton = () => {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const cardCount = isMobile ? 2 : 3;

  return (
    <Skeleton label={t('toetused.dashboard.loading')} completedLabel={t('toetused.dashboard.loaded')}>
      <div className={layout['signer-layout']}>
        <div className={layout['signer-layout__heading']}>
          <Skeleton.Block height="h1" width={40} />
          <Skeleton.Block width={80} />
        </div>
        <div className={layout['signer-layout__summary']}>
          {Array.from({ length: cardCount }, (_, index) => (
            <Skeleton.Block key={index} height={68} />
          ))}
        </div>
        <Skeleton.Block height={isMobile ? 720 : 480} />
      </div>
    </Skeleton>
  );
};
