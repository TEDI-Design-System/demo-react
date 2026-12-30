# ADR-002: TanStack Query over a mock API with typed fixtures

- **Status:** Accepted
- **Date:** 2026-12-10
- **ADR ID:** ADR-002
- **Decision Makers:** Markus Lokk (TEDI team reviews in the pull request)

---

## 1. Context

Every screen in the demo shows applications, users, documents and notifications. There is no backend: the demo is a static SPA ([ADR-001](./ADR-001-router.md)). We need one consistent way to provide this data.

The Figma file "Näidisrakendus" (section "Rakendus 1") designs more than the happy path, for example "Minu taotlused – laadimine (skeleton)", "Minu taotlused – tühi olek" and "Minu andmed – salvestatud (toast)". TEDI has components for each: `Skeleton`, `EmptyState`, `Alert` and `ToastContainer` / `sendNotification`, all TEDI-Ready. The data approach decides whether the demo can show these states for real or only as static mockups.

### Requirements

In order of priority:

1. **Shows TEDI loading, empty and error states** on real screens, not only in isolation.
2. **Usable as a template.** Teams look at the demo to see how a TEDI application is built and copy from it, so the data layer should be one they would use in a real project.
3. **Simple to read.** The demo's subject is TEDI. A reader should find a page's data and UI in a few files.
4. **Works as a static site.** No server; hosting is likely GitHub Pages under a base path.
5. **Mutations survive in the session.** Submitting an application or saving contact data shows up on other screens until a reload. Exception (#33): contact details change only on Minu andmed.

### Compared options

Each option was built as a small spike with the same "Minu taotlused" list: skeleton while loading, `EmptyState` when empty, `Alert` on error, and a "submit" mutation followed by a toast. All four type-check and build.

| Option                                      | Loading state | Error state | Mutations                           | Added dependencies      | Added JS (gzip, approx.) |
| ------------------------------------------- | ------------- | ----------- | ----------------------------------- | ----------------------- | ------------------------ |
| 1. Static fixtures imported by pages        | No            | No          | Needs its own store                 | None                    | 0                        |
| 2. Async `api` module + route loaders       | Yes           | Yes         | `api` call + `router.invalidate()`  | None                    | 0                        |
| 3. Option 2 + TanStack Query                | Yes           | Yes         | `useMutation` + targeted invalidate | `@tanstack/react-query` | ~13 kB                   |
| 4. Option 3 + Mock Service Worker (`msw` 3) | Yes           | Yes         | `useMutation` + invalidate          | Query + `msw`           | ~13 kB + ~160 kB         |

The MSW size is mostly its cookie handling (`tough-cookie` with the public suffix list), which a demo must ship to production because the mocks are the backend.

#### 1. Static fixtures

```tsx
import { applicationFixtures } from './-mocks/applications';

const MyApplications = () => <ApplicationsList applications={applicationFixtures} />;
```

Simplest possible, but data is available synchronously, so there is nothing to wait for and nothing that can fail. Loading and error states could only be faked with flags in each page.

#### 2. Async `api` module + route loaders

```ts
// -mocks/api.ts
export const api = {
  async getApplications(): Promise<Application[]> {
    await delay();
    return store.applications;
  },
  async submitApplication(id: string): Promise<void> {
    await delay();
    store.update(id, { status: 'submitted' });
  },
};
```

```tsx
export const Route = createFileRoute('/toetused/taotlused')({
  loader: () => api.getApplications(),
  pendingComponent: ApplicationsSkeleton,
  errorComponent: ApplicationsError,
  component: MyApplications,
});

const MyApplications = () => {
  const applications = Route.useLoaderData();
  const router = useRouter();

  const submit = async (id: string) => {
    await api.submitApplication(id);
    await router.invalidate();
    sendNotification({ type: 'success', role: 'status', title: t('applications.submitted') });
  };

  return <ApplicationsList applications={applications} onSubmit={submit} />;
};
```

Uses only what ADR-001 already brought: loaders, `pendingComponent` and `errorComponent`. The router has no mutation primitive, so each form keeps its pending and error state in `useState`, and `router.invalidate()` reloads every active loader after a save.

#### 3. TanStack Query on top

```ts
// -mocks/queries.ts
export const applicationsQuery = () =>
  queryOptions({
    queryKey: ['applications'],
    queryFn: () => api.getApplications(),
  });
```

```tsx
export const Route = createFileRoute('/toetused/taotlused')({
  loader: ({ context }) => context.queryClient.ensureQueryData(applicationsQuery()),
  pendingComponent: ApplicationsSkeleton,
  errorComponent: ApplicationsError,
  component: MyApplications,
});

const MyApplications = () => {
  const { data } = useSuspenseQuery(applicationsQuery());
  const queryClient = useQueryClient();
  const submit = useMutation({
    mutationFn: api.submitApplication,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: applicationsQuery().queryKey });
      sendNotification({ type: 'success', role: 'status', title: t('applications.submitted') });
    },
  });

  return <ApplicationsList applications={data} onSubmit={(id) => submit.mutate(id)} submitting={submit.isPending} />;
};
```

The route still declares loading and error UI, so TEDI usage is the same as in option 2. The loader starts the query (also on link hover, through `defaultPreload: 'intent'`), and the component reads it from Query's cache. Mutations get `isPending`, `error` and `onSuccess` from `useMutation` and refresh only the queries they affect. This is the pattern TanStack documents for Router with Query, and TanStack Query is widely used in React projects (~97M weekly npm downloads).

#### 4. MSW in front

Pages call `fetch('/api/applications')`; MSW handlers answer from fixtures. It is the most realistic (requests show in the network tab, the app code would work against a real API unchanged) but:

- the service worker must start before the first render (top-level `await` in `main.tsx`),
- `mockServiceWorker.js` lives in `public/`, must be regenerated when `msw` updates, and needs its URL set for a base path like GitHub Pages,
- the data path runs through three layers (page, `fetch` client, handler) before reaching the fixtures,
- ~160 kB gzip in production, more than the router and React DOM together.

---

## 2. Decision

Use **option 3**: **TanStack Query** (`@tanstack/react-query`) over an async **mock `api` module** whose seed data are **typed TypeScript fixtures**, with queries started in **TanStack Router loaders**.

### Data

- The fake server (fixtures, store, delay, error switch) lives in the application's `mock-backend/` folder, for example `src/toetused/mock-backend/fixtures/applications.ts`. A real application deletes this folder and nothing else changes shape.
- The typed fetchers (`<screen>-api.ts`, which also own the resource interfaces, because they are the api contract) and their query factories (`<screen>-queries.ts`) live in the vertical that uses them, for example `src/toetused/dashboard/applicant/`. They move to their own vertical (for example `src/toetused/applications/`) when a second screen needs them.
- Each resource has a plain `interface`, and fixtures are written as `[...] satisfies Application[]`. A wrong value is a type error, shown in the editor while typing and failing `npm run build` and CI.
- Dates are computed relative to today with `dayjs` (a `fromToday(-5, '14:21')` helper), so the demo never shows stale dates, and the offsets show which rule a record triggers (a draft expiring in 12 days falls inside the 14-day notice window). Shared records (users, organizations) are defined once and referenced, so data stays consistent across screens.
- All roles share one application store. A record (`ApplicationRecord` in `mock-backend/application-record.ts`) holds the application, its applicant, its processing data (missing when it is not in the processors' queue, for example a draft) and, once prepared, its decision. The processor's name is kept only in the processing data, so the roles can't disagree. Each api function returns only what its role may see: `getApplications` the user's own applications, `getDecisions` the signer's own decisions, `getQueue` every application in the queue. The processor's `getDeadlines` and `getRecentActivity` are built from the same records (the round end from the service), not from their own fixtures, so they can't disagree with the queue. `getApplications` and `getDecisions` list the allowed fields one by one, because TypeScript does not report a new record field that leaks through a spread.
- Fixtures hold only JSON-serializable values (dates as ISO strings), so the store can be saved as-is.
- The store is built in memory from the fixtures when the app loads. The fixture files are never written to, and a reload starts again from the fixtures. Changes survive navigation and a role switch, and a reload resets them (#33). The store is not persisted in `sessionStorage`, because a stored copy goes out of date: fixture dates are relative to today, and all deployed branches share one origin, so in the same tab one branch could load data saved by another with a different shape. Reconsider this in the wizard issue, where a reload would lose a half-filled application.

### `api` module

- The only way to read or change data. Every function is `async`, so the same functions could later call a real backend.
- Data is scoped by user: functions take the `userId` and return only that user's records.
- Every function that reads data takes the `AbortSignal` Query passes to `queryFn`, the way a real one passes it to `fetch`. Mutations have no signal. An aborted call rejects with `signal.reason`.
- Every call waits an artificial delay, set in one place. The router shows `pendingComponent` only after `pendingMs` (default 1000 ms), so the delay and the router's `defaultPendingMs` are set together, or the skeleton never appears.
- The empty state comes from data, not from a switch: a separate fake user (`mari-new`) has no records. Once mutations exist, a new user who submits an application stops being empty without clearing a flag.
- The error state is a hidden switch: when `sessionStorage['toetused.mockError']` is `'1'`, every call rejects after the delay. The README describes it.

### TanStack Query

- One `QueryClient` is created in `main.tsx`, provided with `QueryClientProvider` and passed into the router context (`createRootRouteWithContext<{ queryClient: QueryClient }>()`). The router sets `defaultPreloadStaleTime: 0`, so Query, not the router, decides when data is fresh.
- Each screen has one query factory (for example `dashboardQueries`), so the query key and function are written once and reused by loaders, components and invalidation. Keys of user data start with `userQueryScope(userId)` (`src/toetused/session/user-query-scope.ts`), so logout removes the user's cached data with one `removeQueries` call.
- Routes call `queryClient.query` in `loader` (`ensureQueryData` is deprecated since Query 5.102); components read with `useSuspenseQuery`.
- `staleTime: Infinity`: mock data changes only through the demo's own mutations, so cached data stays fresh until a mutation invalidates it. (`'static'` would also ignore invalidation.)
- Query `retry` is turned off: the mock fails only on purpose, and the default (3 retries with backoff, about 7 seconds) would delay the error state.
- `@tanstack/eslint-plugin-query` (`flat/recommended-strict`) checks, among other things, that every `queryFn` dependency is in its key.
- Mutations use `useMutation`: call the `api`, invalidate the affected queries, then toast.
- Exception: when the api function returns the whole updated resource, put it in the cache with `setQueryData` instead of invalidating. Invalidating would add a second mock delay before the screen shows the saved data. Other queries the change affects are still invalidated.

### TEDI states

- Loading: `Skeleton` in the route's `pendingComponent`. It announces loading start and end to screen readers through the `AccessibilityProvider` already in the app, with translated `label` and `completedLabel`.
- Error: `Alert` in the route's `errorComponent`, default `role: 'alert'`.
- Empty: `EmptyState` in the page component when a list is empty.
- Saved: `sendNotification` with `role: 'status'`, so screen readers announce it politely.

No MSW.

---

## 3. Consequences

**Positives:**

- All Figma states (skeleton, empty, error, toast) are shown on real screens with TEDI components.
- The demo uses the data library most React teams already use, combined with TanStack Router the way TanStack documents it, so readers can copy the pattern into real projects.
- Forms get pending and error state from `useMutation` instead of hand-written state in each form.
- A save refreshes only the queries it affects.
- Fixture mistakes are type errors: shown in the editor and failing the build, with no extra dependency, script or runtime check.
- Dates relative to today keep the demo looking current; shared records keep screens consistent.
- Moving to a real backend means replacing the `api` module internals. Queries, routes and components stay.
- Works on any static host with no service worker and no base path handling.

**Negatives:**

- More concepts than loaders alone: `QueryClient` in router context, query keys, `queryOptions`, two caches (Query's and the router's, with Query in charge).
- Each query is referenced twice per route: `queryClient.query` in the loader and `useSuspenseQuery` in the component.
- More non-TEDI code per screen, which a reader has to look past to see the TEDI parts.
- Adds one dependency, about 13 kB gzip.
- Fixtures are TypeScript, so they are less like a raw API response than JSON and less inviting for non-developers to edit.
- The `api` module and its store are custom code we maintain.

---

## 4. Alternatives

| Alternative                      | Reason for Rejection                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Static fixtures imported      | Data is synchronous, so loading and error states cannot happen. Fails the first requirement. Mutations would need a separate store anyway.                                                                                                                                                                                                                                                                             |
| 2. `api` module + route loaders  | Fewest concepts and no dependency, but each form hand-writes its mutation pending and error state, `router.invalidate()` reloads every active loader, and it is not the data layer teams use in real projects, so it is weaker as a template.                                                                                                                                                                          |
| 4. Option 3 + MSW                | Most realistic, but three layers between a page and its data, a service worker that must start before render and be configured for the base path, and ~160 kB gzip shipped to production. Too much machinery for a demo whose subject is TEDI.                                                                                                                                                                         |
| JSON fixtures validated with Zod | Looks like an API response and is easy to edit, but imported JSON cannot be typed exactly (`status` becomes `string`), so a Zod schema and runtime parse are needed, and mistakes show only when a screen loads the file. Failing the build would need a custom check script. JSON also cannot compute dates relative to today. Validating our own mock data is not a problem the demo has; Zod fits better for forms. |
| JSON cast to its type, unchecked | No dependency, but a typo in a JSON value is never caught.                                                                                                                                                                                                                                                                                                                                                             |
| JSON Schema files checked in CI  | Caught in the editor and CI, but schema files to maintain and TS types written or generated separately. Too much for a demo.                                                                                                                                                                                                                                                                                           |

---

## 5. Rationale

Only options 2 to 4 can show loading and error states, because only they make data asynchronous. All three show the same TEDI components through the same route-level `pendingComponent` and `errorComponent`; they differ in what sits between the page and the data.

The demo is also a template: teams look at it to see how a TEDI application is built. Option 2 is the smallest, but its data layer is one teams would replace in a real project. TanStack Query is what most of them would use, it pairs with the router chosen in ADR-001, and it gives mutation state that the demo's forms (application wizard, contact data, signing) would otherwise write by hand. Its cost, about 13 kB and a few extra concepts, is small for that.

Seed data are TypeScript fixtures because that is the most common way to write frontend mocks and the simplest: the compiler checks them, with no schema library or check script. They can also compute dates relative to today and reuse shared records, which JSON cannot. JSON with Zod was considered for looking like an API response, but it adds a dependency and a runtime check for data we write ourselves.

MSW would add more realism (real `fetch` calls), but the network layer is not something a reader of a TEDI demo needs to see, and its production cost and service worker setup are high for a static demo.

---

## 6. Related Documents / Future Work

- Issue: [#6 Decide how the demo provides mock data (ADR)](https://github.com/TEDI-Design-System/demo-react/issues/6)
- [ADR-001: TanStack Router with file-based routing](./ADR-001-router.md)
- [TanStack Router: External data loading (TanStack Query)](https://tanstack.com/router/latest/docs/framework/react/guide/external-data-loading)
- [TanStack Router: Data loading](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading)
- [TanStack Query: Query options](https://tanstack.com/query/latest/docs/framework/react/guides/query-options)
- [TanStack Query: Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations)
- [Mock Service Worker: Browser integration](https://mswjs.io/docs/integrations/browser)
- Future work:
  - Done (#16): `@tanstack/react-query` installed; `QueryClient`, mock backend, store and first fixtures added with the applicant Töölaud
  - Consider Zod for form validation in the wizard issue
  - Not added (#16): TanStack Query Devtools
  - Decided (#16): empty state through a user with no records, error state through a hidden `sessionStorage` switch
  - Decided (#16): fake users map to data by `userId`; `mari` has the full history, `mari-new` has none
  - Decided (#33): the store is not persisted in `sessionStorage`, a reload resets changes
  - Decide how readers of the deployed demo trigger mock scenarios without the console (for example a query string or a demo panel), once there is more than the error scenario
