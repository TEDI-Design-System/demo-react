import { createFileRoute, redirect } from '@tanstack/react-router';

// Avaleht comes in its own issue, until then the first page is Töölaud
export const Route = createFileRoute('/toetused/')({
  beforeLoad: () => {
    throw redirect({ to: '/toetused/toolaud', replace: true });
  },
});
