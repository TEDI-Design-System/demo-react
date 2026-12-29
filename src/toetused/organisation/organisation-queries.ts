import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../session/user-query-scope';
import type { UserId } from '../session/users';
import { getOrganisation } from './organisation-api';

export const organisationQueries = {
  detail: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'organisation'] as const,
      queryFn: ({ signal }) => getOrganisation(userId, signal),
    }),
};
