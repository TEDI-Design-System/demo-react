import { useQueryClient } from '@tanstack/react-query';
import { useRouteContext, useRouter } from '@tanstack/react-router';
import { useCallback } from 'react';

import { dashboardQueries } from '../dashboard/dashboard-queries';

export const useLogout = () => {
  const store = useRouteContext({ from: '__root__', select: (context) => context.session });
  const router = useRouter();
  const queryClient = useQueryClient();

  // Reads the session when called, so a second call (a timer firing after the logout) does nothing
  const endSession = useCallback(
    (leavePage: () => Promise<void>) => {
      const session = store.getSession();
      if (!session) return;

      store.logout();
      // Removed only after the pages using the data have unmounted, or their queries would fetch it again
      void leavePage().then(() => queryClient.removeQueries({ queryKey: dashboardQueries.user(session.userId) }));
    },
    [store, queryClient],
  );

  const logout = useCallback(() => endSession(() => router.navigate({ to: '/toetused' })), [endSession, router]);

  const expireSession = useCallback(
    () =>
      endSession(() =>
        router.navigate({
          to: '/toetused/login',
          search: { redirect: router.state.location.href, expired: true },
          replace: true,
        }),
      ),
    [endSession, router],
  );

  return { logout, expireSession };
};
