import { queryOptions } from '@tanstack/react-query';

import type { UserId } from '../session/users';
import { getActivity, getApplications, getDeadlines, getNotifications, getServices } from './dashboard-api';

const userScope = (userId: UserId) => ['user', userId] as const;

export const dashboardQueries = {
  user: userScope,
  applications: (userId: UserId) =>
    queryOptions({
      queryKey: [...userScope(userId), 'applications'] as const,
      queryFn: ({ signal }) => getApplications(userId, signal),
    }),
  activity: (userId: UserId) =>
    queryOptions({
      queryKey: [...userScope(userId), 'activity'] as const,
      queryFn: ({ signal }) => getActivity(userId, signal),
    }),
  notifications: (userId: UserId) =>
    queryOptions({
      queryKey: [...userScope(userId), 'notifications'] as const,
      queryFn: ({ signal }) => getNotifications(userId, signal),
    }),
  deadlines: (userId: UserId) =>
    queryOptions({
      queryKey: [...userScope(userId), 'deadlines'] as const,
      queryFn: ({ signal }) => getDeadlines(userId, signal),
    }),
  services: () =>
    queryOptions({
      queryKey: ['services'] as const,
      queryFn: ({ signal }) => getServices(signal),
    }),
};
