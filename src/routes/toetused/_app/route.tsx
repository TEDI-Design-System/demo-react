import { createFileRoute, Outlet } from '@tanstack/react-router';

import { AppShell } from '../../../toetused/app-shell/app-shell';

const AppLayout = () => (
  <AppShell>
    <Outlet />
  </AppShell>
);

export const Route = createFileRoute('/toetused/_app')({
  component: AppLayout,
});
