# YAZIO - trial day Jhonatan

## key points about the project

Note: The setup instructions are in next session.

This project implements a welcome funnel with a dynamic questionnaire and a CTA powered by an A/B/C experiment, optimized for architectural clarity and automated tests. Below are concise points for a quick technical review.

- Core features
  - Dynamic questionnaire fetched from a mock API (json-server) with Typia runtime validation to guarantee data shape.
  - Step-by-step navigation that persists user answers and detects the end of the flow.
  - Type-driven rendering: single or multiple choice with specialized components.
  - CTA variant fetched from the backend and reflected in UI label/behavior.

- Project organization (high level)
  - src/features/welcome-funnel/
    - components/
      - Questionnaire.tsx: orchestrates flow and rendering.
      - QuestionHandler.tsx: routes question type to the correct component.
    - hooks/
      - useQuestionaire.ts: state, loading, answers, progression, and completion.
    - services/
      - questions.api.ts and cta.api.ts: HTTP access, validated via typia.assert.
    - types/: domain types (Question, Cta, etc.).
  - shared/services/http.ts: Axios client configured by VITE_ variables.
  - tests/json-server/db.json: mock API data used in dev and tests.

- Architecture and data flow
  - Loading: fetchQuestions() hydrates the questionnaire; fetchCtaType() retrieves the CTA variant and is runtime-validated with Typia.
  - State: useQuestionaire keeps an answers map Record<questionId, string[]> and the current index; isComplete is derived from questions length and index.
  - Rendering: QuestionHandler maps answer_type ("single" | "multiple") to SimpleChoice/MultipleChoice, making it easy to extend with new types.
  - Merging profile + quiz data: the MVP stores quiz answers locally. On submit (triggered by the CTA), answers are transformed into a normalized payload. If user profile data is collected earlier (e.g., age, gender), it is merged as { profile, quiz: answers } and validated before sending. If profile is absent, only quiz data is sent.

- CTA variant behavior and tracking
  - Variants come from GET /cta-type and map to types "control" | "controlB" | "controlC". The variant controls button label/appearance/action without complex branching.
  - Recommended tracking (not coupled at runtime):
    - cta_impression with { variant } when the type is fetched.
    - cta_click with { variant } when the user clicks.
    - funnel_complete with { variant, answeredCount } when isComplete turns true or on final submit.
  - In dev/tests the variant is deterministic via the mock DB, ensuring reproducible scenarios.

- AI usage and manual intervention
  - No AI is used at runtime in the product. AI was used during development to accelerate documentation and test planning.
  - Manual work: schema design and strict Typia validation, the question-type routing, state machine for progression, and Cypress specs were authored and curated by hand.

- What I would extend with more time
  - Persist submission: POST a validated { profile, quiz } payload and handle server errors/retries.
  - Analytics service: add a small adapter (e.g., window.dataLayer or SDK) to emit the events above with sampling and privacy guards.
  - Variant allocation: add exposure control and bucketing rules (sticky assignment) instead of fully server-decided type.
  - Accessibility & UX: better focus management between steps, keyboard navigation, and progress indicators.
  - i18n: move copy keys to a translation layer and cover pluralization.
  - Tests: add unit tests for the hook and component mapping; increase E2E coverage for edge cases.

- End-to-end tests (Cypress) and results
  - Specs cover loading, answering/progression, and CTA behavior (including variants).

| Spec | Result |
|---|---|
| questionnaire.answering.cy.ts | ✔ Passed |
| questionnaire.cta.cy.ts | ✔ Passed |
| questionnaire.loading.cy.ts | ✔ Passed |
| All specs | ✔ All specs passed! |


## Development setup

This project was built using my [spa-react-template](https://github.com/getJv/spa-react-template)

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
