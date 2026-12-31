import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';

import { NotFound } from '../not-found/not-found';
import { AppShell } from '../toetused/app-shell/app-shell';
import { PublicShell } from '../toetused/public-shell/public-shell';
import type { SessionStore } from '../toetused/session/session-store';
import { useSession } from '../toetused/session/use-session';

interface RouterContext {
  session: SessionStore;
  queryClient: QueryClient;
}

const RootNotFound = () => {
  const { session } = useSession();
  const Shell = session ? AppShell : PublicShell;

  return (
    <Shell>
      <NotFound />
    </Shell>
  );
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: Outlet,
  notFoundComponent: RootNotFound,
});
