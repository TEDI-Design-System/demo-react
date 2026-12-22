import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../../session/user-query-scope';
import type { UserId } from '../../session/users';
import { getActivity, getApplications, getDeadlines, getNotifications, getServices } from './dashboard-api';

export const dashboardQueries = {
  applications: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'applications'] as const,
      queryFn: ({ signal }) => getApplications(userId, signal),
    }),
  activity: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'activity'] as const,
      queryFn: ({ signal }) => getActivity(userId, signal),
    }),
  notifications: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'notifications'] as const,
      queryFn: ({ signal }) => getNotifications(userId, signal),
    }),
  deadlines: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'deadlines'] as const,
      queryFn: ({ signal }) => getDeadlines(userId, signal),
    }),
  services: () =>
    queryOptions({
      queryKey: ['services'] as const,
      queryFn: ({ signal }) => getServices(signal),
    }),
};
