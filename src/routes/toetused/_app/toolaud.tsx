import { createFileRoute } from '@tanstack/react-router';

import { ApplicantSkeleton } from '../../../toetused/dashboard/applicant/applicant-skeleton';
import { dashboardQueries } from '../../../toetused/dashboard/applicant/dashboard-queries';
import { Dashboard } from '../../../toetused/dashboard/dashboard';
import { DashboardError } from '../../../toetused/dashboard/dashboard-error';
import { USERS } from '../../../toetused/session/users';

export const Route = createFileRoute('/toetused/_app/toolaud')({
  loader: async ({ context: { userId, queryClient } }) => {
    if (USERS[userId].roleId !== 'applicant') return;

    void queryClient.query(dashboardQueries.activity(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.notifications(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.deadlines(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.services()).catch(() => undefined);
    await queryClient.query(dashboardQueries.applications(userId));
  },
  pendingComponent: ApplicantSkeleton,
  errorComponent: DashboardError,
  component: Dashboard,
});
