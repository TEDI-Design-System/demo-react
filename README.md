# TEDI demo application (React)

A demo application built with [`@tedi-design-system/react`](https://github.com/TEDI-Design-System/react). It shows how TEDI components work together in realistic application views: layouts, navigation, forms, tables and states such as loading, empty and error.

The demo holds several applications in one single-page app, each under its own path:

| Path              | Application                                 |
| ----------------- | ------------------------------------------- |
| `/toetused`       | Grants self-service (Toetuste iseteenindus) |
| `/haridusportaal` | Education portal (planned)                  |

All data, login and roles are fake. There is no backend.

## Getting started

Requirements: Node.js 26 (see `.nvmrc`) and npm 11.

```bash
nvm use
npm install
npm run dev
```

The app runs at http://localhost:5173.

## Scripts

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server             |
| `npm run build`     | Build to `dist/` and type check  |
| `npm run preview`   | Serve the production build       |
| `npm run typecheck` | Type check only                  |
| `npm run lint`      | ESLint and Stylelint, with fixes |
| `npm run format`    | Format all files with Prettier   |

## Deployment

Every push builds the active branches and deploys them to GitHub Pages ([`deploy.yml`](.github/workflows/deploy.yml)), like the TEDI Storybook:

- https://storybook.tedi.ee/demo-react/ lists the deployed branches
- each deployed branch is at `https://storybook.tedi.ee/demo-react/<branch>/`: `main`, `development`, and other branches with a commit in the last 30 days

Each branch is built with `vite build --base=/demo-react/<branch>/`, and the router takes its base path from `import.meta.env.BASE_URL`. GitHub Pages has no SPA fallback, so [`.github/pages/404.html`](.github/pages/404.html) sends deep links to the matching branch with `?spa-path=`, and `src/main.tsx` restores the URL before the router starts. Branches created before this setup are skipped until `development` is merged into them.

## Mock data

Data comes from an in-memory mock backend (`src/toetused/mock-backend/`, [ADR-002](docs/adr/ADR-002-mock-data.md)). Every call waits a short delay, so loading states show.

- **Empty state:** log in with the card "Taotleja, uus kasutaja". That user has no applications.
- **Error state:** in the browser console run `sessionStorage.setItem('toetused.mockError', '1')` and reload. Every data request then fails. To fail only some, give resource names instead of `'1'`, e.g. `'services'` or `'activity,notifications'`: the page loads and only those sections show an error. Remove it with `sessionStorage.removeItem('toetused.mockError')`.

## Tech stack

- [Vite](https://vite.dev/), React 19, TypeScript
- [TanStack Router](https://tanstack.com/router) with file-based routing ([ADR-001](docs/adr/ADR-001-router.md))
- [TanStack Query](https://tanstack.com/query) over a mock api ([ADR-002](docs/adr/ADR-002-mock-data.md))
- [i18next](https://www.i18next.com/) for Estonian (default) and English
- SCSS modules for styles beyond TEDI components

## Contributing

- Branch off `development` and open pull requests into `development`. `development` is merged into `main` for releases.
- Branch names and commit messages follow the TEDI [commit convention](https://github.com/TEDI-Design-System/general/wiki/Commit-convention), checked by commitlint on commit.
- Architecture decisions are recorded in [`docs/adr/`](docs/adr/).

## License

[MIT](LICENSE)
