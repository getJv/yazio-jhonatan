# React Template (Rsbuild + Typia + Cypress)

Simple React template with:

- Rsbuild for fast dev/build
- Json Server for API mock
- Typia for runtime validation
- Cypress (separate workspace) for E2E tests

This README explains how to start the project, how to run the mock API, how to run Cypress tests, the main directories, and how Typia validation works.

---

## Requirements

- Node.js LTS and pnpm installed
- Ports used: 3000 (app) and 3100 (mock API)

## Install

```bash
pnpm install
```

## Environment variables

Create a .env in the project root with at least:

```
VITE_API_URL=http://localhost:3100
VITE_API_TIMEOUT=10000
```

The HTTP client reads these values from import.meta.env. If they are missing or invalid, the app will throw an error at startup.

## Start development (order matters)

1. Start the mock API first (so the app finds it):

```bash
pnpm json:server
```

This runs json-server on http://localhost:3100 using tests/json-server/db.json.

2. In a second terminal, start the app:

```bash
pnpm dev
```

The app will be available at http://localhost:3000.

Tip: If ports are stuck, you can free them:

```bash
pnpm ports-releaser
```

## Cypress tests

Preparation (first time or after reinstalling Node/Cypress cache):

```bash
pnpm cy:install
```

To run tests, make sure BOTH services are online:

- App: pnpm dev (port 3000)
- Mock API: pnpm json:server (port 3100)

Then run one of:

```bash
pnpm cy:open   # interactive mode
pnpm cy:run    # headless mode
```

There is also a convenience pipeline script that starts everything and runs headless tests:

```bash
pnpm cy:pipeline
```

## Build and preview

```bash
pnpm build
pnpm preview
```

## Main directories

- src/
  - shared/services/http.ts — Axios instance using VITE_API_URL and VITE_API_TIMEOUT
  - features/posts/ — example feature with API service, hook, and types
  - env.d.ts — ambient types for env
- tests/json-server/db.json — mock data for json-server
- rsbuild.config.ts — Rsbuild config

## Typia runtime validation (quick intro)

Typia adds runtime validation based on your TypeScript types. After installing dependencies, the prepare script (ts-patch install && typia patch) is already set up in package.json, so Typia hooks into TypeScript.

Typical usage:

- Define a type (e.g., Post) in TypeScript
- Validate unknown data at runtime using typia.assert<T>(data) or typia.is<T>(data)
- Use it when reading API responses to ensure the shape is correct

Example idea (pseudo-code):

```ts
import typia from 'typia';
import { http } from '@/shared/services/http';
import type { Post } from '@/features/posts/types/Post';

export async function getPosts(): Promise<Post[]> {
  const { data } = await http.get('/posts');
  return typia.assert<Post[]>(data);
}
```

If the data from the API does not match the type, typia.assert will throw, helping you catch issues early.

## Notes

- Keep VITE_API_URL pointing to the mock API during development, or to your real backend in other environments.
- The Cypress workspace is invoked via the root scripts (pnpm cy:\*), so you do not need to cd anywhere.
- Keep instructions simple: start json:server first, then dev; for tests, ensure both are running.
