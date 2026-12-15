import { createFileRoute, Outlet, redirect, useMatches } from '@tanstack/react-router';

import { PublicShell } from '../../../toetused/public-shell/public-shell';

const PublicLayout = () => {
  const fullWidth = useMatches({ select: (matches) => matches.some((match) => match.staticData.fullWidth) });

  return (
    <PublicShell fullWidth={fullWidth}>
      <Outlet />
    </PublicShell>
  );
};

export const Route = createFileRoute('/toetused/_public')({
  beforeLoad: ({ context }) => {
    if (context.session.getSession()) {
      throw redirect({ to: '/toetused/toolaud', replace: true });
    }
  },
  component: PublicLayout,
});
