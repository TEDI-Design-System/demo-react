import { queryOptions } from '@tanstack/react-query';

import { userQueryScope } from '../../session/user-query-scope';
import type { UserId } from '../../session/users';
import { getDecisions } from './signer-api';

export const signerQueries = {
  decisions: (userId: UserId) =>
    queryOptions({
      queryKey: [...userQueryScope(userId), 'decisions'] as const,
      queryFn: ({ signal }) => getDecisions(userId, signal),
    }),
};
