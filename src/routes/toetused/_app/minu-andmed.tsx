import { createFileRoute } from '@tanstack/react-router';

import { ProfilePage } from '../../../toetused/profile/profile-page';
import { profileQueries } from '../../../toetused/profile/profile-queries';

export const Route = createFileRoute('/toetused/_app/minu-andmed')({
  loader: ({ context: { queryClient, userId } }) => {
    void queryClient.query(profileQueries.detail(userId)).catch(() => undefined);
  },
  component: ProfilePage,
});
