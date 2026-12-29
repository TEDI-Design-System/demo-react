import { createFileRoute } from '@tanstack/react-router';

import { dashboardQueries } from '../../../toetused/dashboard/applicant/dashboard-queries';
import { Dashboard } from '../../../toetused/dashboard/dashboard';
import { DashboardError } from '../../../toetused/dashboard/dashboard-error';
import { DashboardSkeleton } from '../../../toetused/dashboard/dashboard-skeleton';
import { processorQueries } from '../../../toetused/dashboard/processor/processor-queries';
import { signerQueries } from '../../../toetused/dashboard/signer/signer-queries';
import { serviceQueries } from '../../../toetused/services/service-queries';
import { USERS } from '../../../toetused/session/users';

export const Route = createFileRoute('/toetused/_app/toolaud')({
  validateSearch: (search: Record<string, unknown>) => search,
  loader: async ({ context: { userId, queryClient } }) => {
    const { roleId } = USERS[userId];

    if (roleId === 'processor') {
      void queryClient.query(processorQueries.deadlines(userId)).catch(() => undefined);
      void queryClient.query(processorQueries.activity(userId)).catch(() => undefined);
      await queryClient.query(processorQueries.queue(userId));
    }
    if (roleId === 'signer') await queryClient.query(signerQueries.decisions(userId));
    if (roleId !== 'applicant') return;

    void queryClient.query(dashboardQueries.activity(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.notifications(userId)).catch(() => undefined);
    void queryClient.query(dashboardQueries.deadlines(userId)).catch(() => undefined);
    void queryClient.query(serviceQueries.list()).catch(() => undefined);
    await queryClient.query(dashboardQueries.applications(userId));
  },
  pendingComponent: DashboardSkeleton,
  errorComponent: DashboardError,
  component: Dashboard,
});
