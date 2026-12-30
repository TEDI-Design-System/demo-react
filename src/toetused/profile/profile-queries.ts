import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../session/user-query-scope';
import type { UserId } from '../session/users';
import { getProfile } from './profile-api';

export const profileQueries = {
  detail: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'profile'] as const,
      queryFn: ({ signal }) => getProfile(userId, signal),
    }),
};
