import { createFileRoute } from '@tanstack/react-router';

import { Dashboard } from '../../../toetused/dashboard/dashboard';
import { DashboardError } from '../../../toetused/dashboard/dashboard-error';
import { dashboardQueries } from '../../../toetused/dashboard/dashboard-queries';
import { DashboardSkeleton } from '../../../toetused/dashboard/dashboard-skeleton';
import { USERS } from '../../../toetused/session/users';

const DashboardPage = () => {
  const { userId } = Route.useRouteContext();

  return <Dashboard userId={userId} />;
};

export const Route = createFileRoute('/toetused/_app/toolaud')({
  beforeLoad: ({ context }) => ({ userId: context.session.getSession()?.userId ?? null }),
  loader: async ({ context: { userId, queryClient } }) => {
    if (!userId || USERS[userId].roleId !== 'applicant') return;

    void queryClient.query(dashboardQueries.activity(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.notifications(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.services()).catch(() => undefined);
    await queryClient.query(dashboardQueries.applications(userId));
  },
  pendingComponent: DashboardSkeleton,
  errorComponent: DashboardError,
  component: DashboardPage,
});
