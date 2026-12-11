import { createRootRoute, Outlet } from '@tanstack/react-router';

import { NotFound } from '../not-found/not-found';
import { AppShell } from '../toetused/app-shell/app-shell';

// Toetused is the default application (`/` redirects there), so every unknown URL gets its shell. #8 picks the shell by login state
const RootNotFound = () => (
  <AppShell>
    <NotFound />
  </AppShell>
);

export const Route = createRootRoute({
  component: Outlet,
  notFoundComponent: RootNotFound,
});
