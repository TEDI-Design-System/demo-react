import { createFileRoute, redirect } from '@tanstack/react-router';

import { OrganisationPage } from '../../../toetused/organisation/organisation-page';
import { organisationQueries } from '../../../toetused/organisation/organisation-queries';
import { USERS } from '../../../toetused/session/users';

export const Route = createFileRoute('/toetused/_app/organisatsioon')({
  beforeLoad: ({ context: { userId } }) => {
    if (USERS[userId].roleId !== 'applicant') throw redirect({ to: '/toetused/toolaud', replace: true });
  },
  loader: ({ context: { queryClient, userId } }) => {
    void queryClient.query(organisationQueries.detail(userId)).catch(() => undefined);
  },
  component: OrganisationPage,
});
