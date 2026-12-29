import { queryOptions } from '@tanstack/react-query';

import { getServices } from './service-api';

export const serviceQueries = {
  list: () =>
    queryOptions({
      queryKey: ['services'] as const,
      queryFn: ({ signal }) => getServices(signal),
    }),
};
