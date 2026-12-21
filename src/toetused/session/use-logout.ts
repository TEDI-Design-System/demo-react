import { useQueryClient } from '@tanstack/react-query';
import { useNavigate, useRouteContext } from '@tanstack/react-router';
import { useCallback } from 'react';

import { dashboardQueries } from '../dashboard/dashboard-queries';

export const useLogout = () => {
  const store = useRouteContext({ from: '__root__', select: (context) => context.session });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Reads the session when called, so a second call (a timer firing after the logout) does nothing
  return useCallback(() => {
    const session = store.getSession();
    if (!session) return;

    store.logout();
    // Removed only after the pages using the data have unmounted, or their queries would fetch it again
    void navigate({ to: '/toetused' }).then(() =>
      queryClient.removeQueries({ queryKey: dashboardQueries.user(session.userId) }),
    );
  }, [store, navigate, queryClient]);
};
