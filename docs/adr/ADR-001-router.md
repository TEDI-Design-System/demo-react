# ADR-001: TanStack Router with file-based routing for the demo application

- **Status:** Proposed
- **Date:** 2026-12-03
- **ADR ID:** ADR-001
- **Decision Makers:** Markus Lokk (TEDI team reviews in the pull request)

---

## 1. Context

demo-react is a demo application that shows how to build an application with `@tedi-design-system/react`. Its scope is still open, but it will mostly be static pages showing TEDI components in layouts, possibly with some realistic flows. It needs client-side routing for pages, nested layouts and navigation (side navigation, breadcrumbs, tabs, pagination).

### Requirements

In order of priority:

1. **Type safety.** Path params, search params and links should be checked at compile time, so a wrong path or missing param fails the build instead of breaking at runtime.
2. **Static SPA.** Built with Vite and served as static files, with no server or SSR. Hosting is not decided yet (GitHub Pages is likely).
3. **Works with TEDI components.** TEDI is router-agnostic: `Link` takes a router link through `as`, `SideNav` and `MobileNav` through `linkAs`, and `Tabs` and `Pagination` are controlled with `value` / `onChange`, so their state can live in the URL.
4. **Light setup.** For a mostly static demo, the router should not turn the project into a framework app.

Familiarity was considered and deliberately given low weight. There is no clear picture of what routers projects using TEDI use today. Some use React Router v6, which is end of life. The decision is based on today's options rather than on existing usage.

### TEDI and routers

TEDI React does not depend on any router. React Router appears only in examples, all importing from `react-router-dom` with no version stated:

- Storybook pages "Usage with React Router" for `Tabs` and `Pagination`
- The `tedi-react` AI skill (`skills/tedi-react/SKILL.md`)
- A code comment in the community `Anchor` component

### Compared routers (December 2026)

We compared `react-router` and `@tanstack/react-router`.

| Package                  | Latest version | Weekly npm downloads | React peer | Size (min + gzip) |
| ------------------------ | -------------- | -------------------- | ---------- | ----------------- |
| `react-router`           | 8.5.3          | ~77M                 | >= 19.2.7  | ~65 kB            |
| `@tanstack/react-router` | 1.170.46       | ~29M                 | >= 18      | ~31 kB            |

Sizes are for the whole package as reported by Bundlephobia. The real cost in the app is lower after tree-shaking, but both routers are small next to React and TEDI, so size is not a deciding factor.

React Router v8 has three modes: declarative, data (`createBrowserRouter`, loaders, actions) and framework (data mode plus a Vite plugin with generated route types). Only framework mode generates route types.

---

## 2. Decision

Use **TanStack Router** (`@tanstack/react-router`) with **file-based routing**.

- Routes are files in `src/routes/`. The Vite plugin (`@tanstack/router-plugin`, placed before `@vitejs/plugin-react`) generates `src/routeTree.gen.ts` with automatic code splitting.
- `routeTree.gen.ts` is **committed to git**, as TanStack recommends: it is part of the application runtime, not a build artifact. It is excluded from ESLint and Prettier.
- TEDI's `Link` is wrapped with `createLink`, so links rendered with TEDI keep TanStack's type-safe `to` and `params`. The same wrapped link is passed to `SideNav` and `MobileNav` through `linkAs`.
- State that belongs in the URL (pagination, active tab, filters) is kept in typed search params through `validateSearch`. Whether to use a validation library or plain functions is decided in the setup issue.

The router is installed in #2 (project setup) after this ADR is accepted.

---

## 3. Consequences

**Positives:**

- Full compile-time type safety without a framework: path params, search params and link targets are inferred from the route tree, so mistakes fail the build.
- Typed search params fit how TEDI components work: `Pagination` and `Tabs` state can live in the URL with real types instead of parsed strings.
- TEDI's own `Link` stays type-safe through `createLink`, so the demo uses TEDI components for navigation rather than the router's link.
- The project stays a plain Vite SPA that works on any static host.
- Folder structure matches URL structure, so readers of the demo can find a page's code from its URL.
- Built-in loaders, pending states, error components and not-found handling are available if the demo grows realistic flows.
- Supports React 18 and 19, so the demo is not held to the newest React by its router.

**Negatives:**

- TEDI's docs only show React Router. The demo will be the first TEDI example with TanStack Router, so readers can't copy patterns between the two directly.
- Less widely used than React Router (~29M vs ~77M weekly downloads), so fewer people will know it already.
- A generated file in the repository, and file naming conventions to learn (`$param`, `_layout` prefixes, `index`).
- Requires a Vite plugin. The build depends on code generation working.
- TanStack Router releases very often on the 1.x line. Updates are frequent but non-breaking by semver.

---

## 4. Alternatives

| Alternative                         | Reason for Rejection                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React Router v8, framework mode     | Typed path params and a typed `href()` helper through generated types, but search params stay untyped `URLSearchParams`, and `as={Link}` on TEDI components takes an untyped string path. Makes the demo a framework app (`routes.ts`, `+types`, app conventions, SSR turned off for SPA). Requires React 19.2.7+ and Node 22.22+. Heavier than a mostly static demo needs. |
| React Router v8, data mode          | Same router TEDI's docs use, and a plain Vite SPA. Rejected because route params, loader data and links are not type-checked, which fails the main requirement.                                                                                                                                                                                                             |
| React Router v8, declarative mode   | No types and no data APIs (loaders, error boundaries).                                                                                                                                                                                                                                                                                                                      |
| TanStack Router, code-based routing | The same types and features, but the route tree is wired by hand, which grows with every route, and code splitting is manual. TanStack's docs call it "not recommended for most applications".                                                                                                                                                                              |
| Next.js / other frameworks          | Bring their own server, build and routing. The demo is a static SPA showing TEDI in a plain React setup.                                                                                                                                                                                                                                                                    |
| No router library                   | We would write and maintain history handling, nested layouts and typed links ourselves.                                                                                                                                                                                                                                                                                     |

---

## 5. Rationale

Type safety is the main requirement, so the real choice was between TanStack Router and React Router framework mode, the only two options that generate route types.

TanStack Router wins on three points that matter for this project:

1. **Search params are typed.** TEDI's `Pagination` and `Tabs` are built to be controlled from the URL, and TanStack is the only option that types and validates search params.
2. **TEDI's `Link` stays typed.** With `createLink`, navigation goes through TEDI's own component with type-checked targets. With React Router, TEDI components get the router link through `as`, and the path is an untyped string.
3. **It stays a plain Vite app.** Framework mode brings a full framework's conventions, which a mostly static demo does not need.

File-based routing was chosen over code-based because it is TanStack's recommended approach, it gives the strongest type linkage with the least code, and code splitting is automatic. The trend across frameworks (Next.js, Nuxt, SvelteKit, React Router framework mode) is also file-based routing.

The main cost is that TEDI's examples use React Router. This is acceptable because TEDI is router-agnostic, and it can be addressed by adding TanStack Router examples to TEDI's docs.

---

## 6. Related Documents / Future Work

- Issue: [#1 Decide the router for the demo application (ADR)](https://github.com/TEDI-Design-System/demo-react/issues/1)
- [TanStack Router: File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing)
- [TanStack Router: Route trees (file-based vs code-based)](https://tanstack.com/router/latest/docs/routing/route-trees.md)
- [TanStack Router: Custom links (`createLink`)](https://tanstack.com/router/latest/docs/framework/react/guide/custom-link)
- [TanStack Router: Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params)
- [TanStack Router: FAQ (committing `routeTree.gen.ts`)](https://tanstack.com/router/latest/docs/framework/react/faq)
- [React Router modes](https://reactrouter.com/start/modes)
- Future work:
  - Install and set up TanStack Router in #2 (project setup) once this ADR is accepted
  - Decide on search param validation (plain functions or a library) in the setup issue
  - When hosting is decided: base path and deep-link fallback (for example a `404.html` on GitHub Pages)
  - Suggest "Usage with TanStack Router" examples for TEDI's docs, and updating the existing React Router examples from `react-router-dom` to `react-router`
