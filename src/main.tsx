import { createRouter, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { routeTree } from './routeTree.gen';
import { AppProviders } from './shared/providers/app-providers';

import '@tedi-design-system/react/index.css';
import './shared/i18n/i18n';

// On GitHub Pages a deep link has no file behind it, so .github/pages/404.html sends it to the branch root
// as ?spa-path=/route?search#hash. Put the original URL back before the router reads it.
const spaPath = new URLSearchParams(window.location.search).get('spa-path');
if (spaPath?.startsWith('/') && !spaPath.startsWith('//')) {
  window.history.replaceState(null, '', import.meta.env.BASE_URL.replace(/\/$/, '') + spaPath);
}

const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL,
  defaultPreload: 'intent',
  scrollRestoration: true,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
);
