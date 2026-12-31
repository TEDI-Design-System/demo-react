import { createFileRoute } from '@tanstack/react-router';

import { RoleSelection } from '../../../toetused/role-selection/role-selection';

interface LoginSearch {
  redirect?: string;
  expired?: true;
}

// Only same-origin paths, so the parameter cannot send the user to another site
const isInternalPath = (value: unknown): value is string =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');

const RoleSelectionPage = () => {
  const { redirect: redirectTo, expired = false } = Route.useSearch();

  return <RoleSelection redirect={redirectTo} isSessionExpired={expired} />;
};

export const Route = createFileRoute('/toetused/_public/login')({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    ...(isInternalPath(search.redirect) && { redirect: search.redirect }),
    ...(search.expired === true && { expired: true }),
  }),
  component: RoleSelectionPage,
});
