# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

- Presentation tier decision: Keep API access in the shared frontend client and render each capability in its own React component. Use relative `/api` paths by default, with the existing `VITE_API_BASE_URL` override. Components own loading, empty, and accessible error states; they do not contain persistence or business rules.
- Logic tier decision: Keep HTTP handling in Express routes and business rules in the backend service layer. Validate request shape and referenced IDs before database writes, return deliberate 4xx responses for invalid or unknown resources, and pass unexpected errors to the existing Express error handler.
- Data tier decision: Use Mongoose models for required fields, references, and defaults. Keep seed data deterministic and idempotent; upsert only the demo records and preserve unrelated application data.
- Activity tracking approach: Accept `userId`, `teamId`, `type`, and positive `minutes`; validate both IDs and ensure the user and team exist before creating a record. Store references as `user` and `team`, calculate points from minutes, and set `occurredAt` when the activity is created. List records through the API.
- Team management approach: Require a non-empty name and mascot, default members to an empty array, and retain valid submitted member references. List teams with their member IDs.
- Leaderboard approach: Sum activity points per team, sort by total descending, and return `teamName`, `totalPoints`, and sequential 1-based `rank` values.
- Workout suggestions approach: Find the user by email, select workouts that match the user's fitness goal or recent activity focus, and include a short reason for the leading suggestion. Return a 4xx response if no user matches.

## Test plan

- Data tier: `npm run test:data --prefix octofit-tracker/backend` — verifies model validation/defaults and repeatable, non-destructive seeding. A failure points to a data contract or seed behavior regression. Baseline: 4 validation tests fail because model fields are not required; the seed test passes.
- API: `npm run test:api --prefix octofit-tracker/backend` — verifies activity/team creation, leaderboard aggregation/ranking, and personalized workout suggestions including invalid-input handling. A failure points to route/service contract behavior. Baseline: all 4 tests fail: activity and team POSTs return `501`, the leaderboard is empty, and suggestions do not include a reason.
- Frontend: `npm test --prefix octofit-tracker/frontend` — verifies API-backed rendering and loading, empty, and accessible error states. A failure points to presentation or client integration behavior. Baseline: all 15 tests fail; capability data, request behavior, and the required UI states are not implemented.
- Backend build: `npm run build --prefix octofit-tracker/backend` — checks TypeScript compilation. Baseline: passes.
- Frontend build: `npm run build --prefix octofit-tracker/frontend` — checks TypeScript compilation and the Vite production build. Baseline: passes.
