import { createFileRoute, redirect } from '@tanstack/react-router';

import { serviceQueries } from '../../../toetused/services/service-queries';
import { ServicesPage } from '../../../toetused/services/services-page';
import { USERS } from '../../../toetused/session/users';

export const Route = createFileRoute('/toetused/_app/teenused')({
  beforeLoad: ({ context: { userId } }) => {
    if (USERS[userId].roleId !== 'applicant') throw redirect({ to: '/toetused/toolaud', replace: true });
  },
  loader: ({ context: { queryClient } }) => {
    void queryClient.query(serviceQueries.list()).catch(() => undefined);
  },
  component: ServicesPage,
});
