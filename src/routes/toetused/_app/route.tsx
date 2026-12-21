import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

import { AppShell } from '../../../toetused/app-shell/app-shell';

const AppLayout = () => (
  <AppShell>
    <Outlet />
  </AppShell>
);

export const Route = createFileRoute('/toetused/_app')({
  beforeLoad: ({ context, location }) => {
    const session = context.session.getSession();

    if (!session) throw redirect({ to: '/toetused/login', search: { redirect: location.href }, replace: true });

    return { userId: session.userId };
  },
  component: AppLayout,
});
