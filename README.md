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

## Tech stack

- [Vite](https://vite.dev/), React 19, TypeScript
- [TanStack Router](https://tanstack.com/router) with file-based routing ([ADR-001](docs/adr/ADR-001-router.md))
- [i18next](https://www.i18next.com/) for Estonian (default) and English
- SCSS modules for styles beyond TEDI components

## Contributing

- Branch off `development` and open pull requests into `development`. `development` is merged into `main` for releases.
- Branch names and commit messages follow the TEDI [commit convention](https://github.com/TEDI-Design-System/general/wiki/Commit-convention), checked by commitlint on commit.
- Architecture decisions are recorded in [`docs/adr/`](docs/adr/).

## License

[MIT](LICENSE)
