import { createFileRoute, Outlet, useMatches } from '@tanstack/react-router';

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
  component: PublicLayout,
});
