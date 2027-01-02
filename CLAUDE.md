@AGENTS.md

# Claude Code Guide

## Project overview

This internal tool helps solar sales representatives estimate photovoltaic offers in front of customers. It calculates an installation size, energy production, self-consumption, surplus, estimated savings, installation price including VAT, and payback. The frontend presents monthly production and consumption, an energy breakdown, and a PDF download.

Accuracy matters: incorrect figures can become promises to customers. Do not invent or assume production, pricing, or battery data.

## Tech stack

- Frontend: React 18 with JavaScript/JSX, built and served by Vite.
- Backend: Node.js 20+ and Express 4, using CommonJS modules.
- Data: JSON in `backend/src/data/datos.json`.
- Backend tests: Node.js built-in test runner (`node:test`).
- No Next.js, TypeScript, database, or frontend test framework is configured.

## Architecture

```text
backend/src/
  data/datos.json             Solar production and installation parameters
  routes/api.js               Express API routes
  utils.js                    Economic calculation helpers
  server.js                   Express app setup and route mounting
backend/test/
  calculo.test.js             Tests for calculation helpers
frontend/src/
  App.jsx                     Form, API requests, and page composition
  App.css                     Global and form styles
  main.jsx                    React entry point
  Components/
    Input.jsx                 Reusable controlled input
    EnergyBreakdown/          Self-consumption and surplus visualization
    MonthlyChart/             Monthly production and consumption chart
    MonthlyDetails/           Expandable monthly figures table
    Results/                  Offer summary and PDF export
```

The backend mounts `backend/src/routes/api.js` under `/api`. It currently provides:

- `GET /api/provincias` — province names from the solar data.
- `POST /api/oferta` — accepts `provincia`, `consumo`, `superficie`, and `precioLuz`; returns offer totals and monthly figures.

Keep the API response and its frontend consumers consistent when changing fields or behavior.

## Coding standards

- Follow the existing JavaScript and JSX style; keep changes focused and readable.
- Use `camelCase` for variables and functions, and `PascalCase` for React components.
- Use Spanish, clear, customer-friendly text in the interface; avoid unexplained technical jargon.
- Preserve existing Spanish domain names in API payloads.
- Put HTTP handlers in `backend/src/routes/` and calculation helpers in `backend/src/utils.js`.
- Add comments only when they clarify non-obvious behavior.

## React guidelines

- Use function components and hooks, following patterns already present in the app.
- Keep form fields controlled by React state and associate each input with its label.
- Build focused, reusable components under `frontend/src/Components/`.
- Pass API results to display components through props; do not duplicate calculation logic in the UI.
- Use semantic HTML and accessible labels, focus states, and announcements for updated results.

## API guidelines

- Add endpoints to `backend/src/routes/api.js`; keep `server.js` focused on middleware, mounting routes, and startup.
- Validate all request values on the server, including required fields, numeric values, and province membership. Frontend validation is not sufficient.
- Return clear 4xx responses for invalid requests and do not expose stack traces or internal errors to clients.
- Preserve established response shapes unless the task includes coordinated frontend changes.
- Any change to a calculation or pricing assumption must be explicit, explained, and tested against a manually checked expected value.

## Testing

- Run backend tests with `cd backend && npm test`.
- Run the frontend production build with `cd frontend && npm run build`.
- Add or update focused tests for changed behavior. Backend tests use `node:test`; no frontend test framework is currently configured.
- Calculation fixes require a test with an expected value calculated by hand.
- Before finishing a task, test a real case in the browser when practical and state what was not verified.

## Git conventions

No project-specific commit or branch naming convention is configured. Unless the project owner says otherwise:

- Use Conventional Commit prefixes such as `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, or `chore:`.
- Choose descriptive branch names, such as `feat/monthly-report` or `fix/decimal-validation`.
- Do not create commits or branches unless requested.

## Security

- The API currently has no authentication or authorization; do not imply otherwise or add an authentication scheme without a requirement.
- Never commit credentials, tokens, or customer-private data.
- Keep deployment secrets in environment variables; document variable names, never secret values.
- Treat request data as untrusted and validate it before calculations or file/data access.
- Do not expose internal error details or sensitive inputs in logs or API responses.

## Workflow

1. Read the directly related frontend, backend, data, and test files before editing.
2. Trace calculation inputs and API response usage so related code stays consistent.
3. Make the smallest complete change and avoid adding libraries without justification.
4. Update directly related tests and documentation.
5. Run relevant tests/builds and, when practical, verify a real scenario in the browser.
6. Report the implementation and any validation that could not be completed.

## Restrictions

- Do not introduce Next.js, TypeScript, a database, or additional frameworks without explicit approval.
- Do not invent business rules, production figures, prices, battery assumptions, or other solar data. Ask or clearly label assumptions.
- Do not alter solar formulas, pricing, province data, or API response fields as unrelated cleanup.
- Do not edit generated build output (`frontend/dist/`) or installed dependencies (`node_modules/`) directly.
- Do not hide failures, return fake success data, or weaken validation to make a task appear complete.
