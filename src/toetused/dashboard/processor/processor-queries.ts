import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../../session/user-query-scope';
import type { UserId } from '../../session/users';
import { getQueue } from './processor-api';

export const processorQueries = {
  queue: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'queue'] as const,
      queryFn: ({ signal }) => getQueue(signal),
    }),
};
