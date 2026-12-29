import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../session/user-query-scope';
import type { UserId } from '../session/users';
import { getContracts } from './report-api';

export const reportQueries = {
  contracts: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'contracts'] as const,
      queryFn: ({ signal }) => getContracts(userId, signal),
    }),
};
