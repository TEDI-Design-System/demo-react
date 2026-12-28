import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { DashboardCard } from './dashboard-card';
import { DashboardSection } from './dashboard-section';
import { SectionSkeleton } from './section-skeleton';

interface DashboardSectionCardProps {
  title: string;
  subtitle?: ReactNode;
  skeletonHeight: number;
  showAll?: boolean;
  footerAction?: string;
  small?: boolean;
  children: ReactNode;
}

export const DashboardSectionCard = ({
  title,
  subtitle,
  skeletonHeight,
  showAll,
  footerAction,
  small,
  children,
}: Readonly<DashboardSectionCardProps>) => {
  const { t } = useTranslation();

  return (
    <DashboardCard title={title} subtitle={subtitle} showAll={showAll} footerAction={footerAction} small={small}>
      <DashboardSection
        fallback={<SectionSkeleton title={title} height={skeletonHeight} />}
        errorTitle={t('toetused.dashboard.section.error')}
      >
        {children}
      </DashboardSection>
    </DashboardCard>
  );
};
