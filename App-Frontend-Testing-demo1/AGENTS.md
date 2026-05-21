# App-Frontend-Testing-demo1

## Stack

- **React 19** + **Vite 8** + **Vitest 4** + **@testing-library/react 16**
- Plain JavaScript (`.jsx`/`.js`), **no TypeScript**

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint (flat config, `eslint.config.js`) |
| `npm run test` | Vitest (headless CLI) |
| `npm run test:ui` | Vitest with UI dashboard |

Run `lint` then `test` before committing.

## Testing

- **Config**: inline in `vite.config.js` — jsdom environment, globals: true, setup: `src/setupTests.js`
- **Setup file** (`src/setupTests.js`): imports `@testing-library/jest-dom` — no other setup needed
- **Test location**: `src/components/test/<Component>.test.jsx`
- **Pattern**:
  ```js
  import { test, expect } from "vitest";        // globals: true, but explicit imports preferred
  import { render, screen } from "@testing-library/react";
  import userEvent from "@testing-library/user-event";
  ```
- Use `userEvent.setup()` + `await user.click()` for interactions
- Use `screen.getByTestId()` / `screen.getByRole()` for queries
- Single test file per component colocated in `test/` subdirectory

## Project structure

- `src/main.jsx` — app entrypoint, renders `<App />` into `#root`
- `src/App.jsx` — main page component
- `src/components/` — reusable components with `test/` subfolders
- `public/` — static assets (favicon, SVG sprite)
