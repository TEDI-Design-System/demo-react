import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { AsyncSection } from '../async-section/async-section';
import { TitledCard } from '../titled-card/titled-card';
import { SectionSkeleton } from './section-skeleton';

interface DashboardSectionCardProps {
  title: string;
  subtitle?: ReactNode;
  skeletonHeight: number;
  action?: ReactNode;
  small?: boolean;
  children: ReactNode;
}

export const DashboardSectionCard = ({
  title,
  subtitle,
  skeletonHeight,
  action,
  small,
  children,
}: Readonly<DashboardSectionCardProps>) => {
  const { t } = useTranslation();

  return (
    <TitledCard title={title} subtitle={subtitle} action={action} small={small}>
      <AsyncSection
        fallback={<SectionSkeleton title={title} height={skeletonHeight} />}
        errorTitle={t('toetused.dashboard.section.error')}
      >
        {children}
      </AsyncSection>
    </TitledCard>
  );
};
