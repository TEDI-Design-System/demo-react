import { Skeleton } from '@tedi-design-system/react/tedi';
import { useTranslation } from 'react-i18next';

interface SectionSkeletonProps {
  title: string;
  height: number;
}

export const SectionSkeleton = ({ title, height }: Readonly<SectionSkeletonProps>) => {
  const { t } = useTranslation();

  return (
    <Skeleton
      label={t('toetused.dashboard.section.loading', { title })}
      completedLabel={t('toetused.dashboard.section.loaded', { title })}
    >
      <Skeleton.Block height={height} />
    </Skeleton>
  );
};
