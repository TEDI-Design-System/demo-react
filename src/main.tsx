import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AppProviders } from './providers/app-providers';
import { routeTree } from './routeTree.gen';
import { ServerError } from './server-error/server-error';
import { PENDING_MS } from './toetused/mock-backend/mock-backend';
import { createSessionStore } from './toetused/session/session-store';

import '@tedi-design-system/react/index.css';
import './i18n/i18n';

// On GitHub Pages a deep link has no file behind it, so .github/pages/404.html sends it to the branch root
// as ?spa-path=/route?search#hash. Put the original URL back before the router reads it.
const spaPath = new URLSearchParams(window.location.search).get('spa-path');
if (spaPath?.startsWith('/') && !spaPath.startsWith('//')) {
  window.history.replaceState(null, '', import.meta.env.BASE_URL.replace(/\/$/, '') + spaPath);
}

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: Infinity } } });

const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
  // The default (1 s) is longer than the mock api delay, so the pending skeleton would never show
  defaultPendingMs: PENDING_MS,
  scrollRestoration: true,
  defaultErrorComponent: ServerError,
  context: { session: createSessionStore(), queryClient },
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }

  interface StaticDataRouteOption {
    // The page draws its own full-width sections, so the shell adds no padding around it
    fullWidth?: boolean;
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </AppProviders>
  </StrictMode>,
);
