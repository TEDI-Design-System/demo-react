import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../session/user-query-scope';
import type { UserId } from '../session/users';
import { getMyData } from './my-data-api';

export const myDataQueries = {
  detail: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'my-data'] as const,
      queryFn: ({ signal }) => getMyData(userId, signal),
    }),
};
