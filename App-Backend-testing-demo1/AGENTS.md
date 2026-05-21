# AGENTS.md — App-Backend-testing-demo1

## Quick start

```bash
npm install
npx prisma generate          # required after clone / pull (generated output is gitignored)
npm test                     # vitest
npx vitest src/service/test/register.test.js   # single test file
npx vitest --ui              # vitest UI mode
```

## Architecture

- Express 5 app entrypoint: `src/app.js` (the root `app.js` is unused)
- Prisma SQLite DB defined in `prisma/schema.prisma`, single `User` model
- Prisma client output: `/generated/prisma` (gitignored — always run `npx prisma generate` after checkout)
- `src/lib/prisma.js` is the Prisma client import — currently empty (tests mock it via `vi.mock`)
- Services: `src/service/` — `register.service.js`, `auth.service.js`, `user.service.js`

## Tests

- **Framework:** Vitest v4 (`"type": "module"` — use `.js` extensions in imports)
- All tests in `src/service/test/` (no config needed, vitest discovers them)
- Tests mock Prisma with `vi.mock("../../lib/prisma.js", ...)` — no real DB needed
- 3 test files, 8 tests, all passing

## Key quirks

- Prisma client writes to `generated/prisma/` (custom `output` in schema), not the default location
- No lint, typecheck, or formatter config in the repo
- No CI/CD configuration
