import { createFileRoute } from '@tanstack/react-router';

import { Home } from '../../../toetused/home/home';

export const Route = createFileRoute('/toetused/_public/')({
  staticData: { fullWidth: true },
  component: Home,
});
