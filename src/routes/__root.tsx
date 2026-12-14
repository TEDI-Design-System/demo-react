import { createRootRoute, Outlet } from '@tanstack/react-router';

import { NotFound } from '../shared/components/not-found/not-found';

const RootLayout = () => (
  <main>
    <Outlet />
  </main>
);

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});
