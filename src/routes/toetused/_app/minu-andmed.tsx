import { createFileRoute } from '@tanstack/react-router';

import { MyDataPage } from '../../../toetused/my-data/my-data-page';
import { myDataQueries } from '../../../toetused/my-data/my-data-queries';

export const Route = createFileRoute('/toetused/_app/minu-andmed')({
  loader: ({ context: { queryClient, userId } }) => {
    void queryClient.query(myDataQueries.detail(userId)).catch(() => undefined);
  },
  component: MyDataPage,
});
