import { createFileRoute, redirect } from '@tanstack/react-router';

import { reportQueries } from '../../../toetused/reports/report-queries';
import { ReportsPage } from '../../../toetused/reports/reports-page';
import { USERS } from '../../../toetused/session/users';

export const Route = createFileRoute('/toetused/_app/aruandlus')({
  beforeLoad: ({ context: { userId } }) => {
    if (USERS[userId].roleId !== 'applicant') throw redirect({ to: '/toetused/toolaud', replace: true });
  },
  loader: ({ context: { queryClient, userId } }) => {
    void queryClient.query(reportQueries.contracts(userId)).catch(() => undefined);
  },
  component: ReportsPage,
});
