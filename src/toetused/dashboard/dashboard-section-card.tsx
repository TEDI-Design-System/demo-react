import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { DashboardCard } from './dashboard-card';
import { DashboardSection } from './dashboard-section';
import { SectionSkeleton } from './section-skeleton';

interface DashboardSectionCardProps {
  title: string;
  skeletonHeight: number;
  showAll?: boolean;
  footerAction?: string;
  children: ReactNode;
}

export const DashboardSectionCard = ({
  title,
  skeletonHeight,
  showAll,
  footerAction,
  children,
}: Readonly<DashboardSectionCardProps>) => {
  const { t } = useTranslation();

  return (
    <DashboardCard title={title} showAll={showAll} footerAction={footerAction}>
      <DashboardSection
        fallback={<SectionSkeleton title={title} height={skeletonHeight} />}
        errorTitle={t('toetused.dashboard.section.error')}
      >
        {children}
      </DashboardSection>
    </DashboardCard>
  );
};
