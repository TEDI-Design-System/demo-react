import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../../session/user-query-scope';
import type { UserId } from '../../session/users';
import { getDeadlines, getQueue, getRecentActivity } from './processor-api';

export const processorQueries = {
  queue: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'queue'] as const,
      queryFn: ({ signal }) => getQueue(signal),
    }),
  deadlines: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'queue-deadlines'] as const,
      queryFn: ({ signal }) => getDeadlines(userId, signal),
    }),
  activity: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'queue-activity'] as const,
      queryFn: ({ signal }) => getRecentActivity(userId, signal),
    }),
};
