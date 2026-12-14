import { createFileRoute, Outlet } from '@tanstack/react-router';

import { PublicShell } from '../../../toetused/public-shell/public-shell';

const PublicLayout = () => (
  <PublicShell>
    <Outlet />
  </PublicShell>
);

export const Route = createFileRoute('/toetused/_public')({
  component: PublicLayout,
});
