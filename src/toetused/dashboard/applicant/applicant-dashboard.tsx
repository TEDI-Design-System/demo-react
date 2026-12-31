import { useSuspenseQuery } from '@tanstack/react-query';

import { useUserId } from '../../session/use-user-id';
import { DashboardActive } from './dashboard-active';
import type { Application } from './dashboard-api';
import { DashboardNewUser } from './dashboard-new-user';
import { dashboardQueries } from './dashboard-queries';

const hasNoApplications = (applications: Application[]) => applications.length === 0;

export const ApplicantDashboard = () => {
  const userId = useUserId();
  const { data: isNewUser } = useSuspenseQuery({
    ...dashboardQueries.applications(userId),
    select: hasNoApplications,
  });

  return isNewUser ? <DashboardNewUser /> : <DashboardActive />;
};
