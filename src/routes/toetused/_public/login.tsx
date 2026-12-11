import { createFileRoute, redirect } from '@tanstack/react-router';

import { RoleSelection } from '../../../toetused/role-selection/role-selection';

interface LoginSearch {
  redirect?: string;
}

// Only same-origin paths, so the parameter cannot send the user to another site
const isInternalPath = (value: unknown): value is string =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');

const RoleSelectionPage = () => {
  const { redirect: redirectTo } = Route.useSearch();

  return <RoleSelection redirect={redirectTo} />;
};

export const Route = createFileRoute('/toetused/_public/login')({
  validateSearch: (search: Record<string, unknown>): LoginSearch =>
    isInternalPath(search.redirect) ? { redirect: search.redirect } : {},
  beforeLoad: ({ context }) => {
    if (context.session.getSession()) {
      throw redirect({ to: '/toetused/toolaud', replace: true });
    }
  },
  component: RoleSelectionPage,
});
