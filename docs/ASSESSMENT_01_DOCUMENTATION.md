# WorkSphere — Assessment 01 Documentation

**Assessment:** 01 — Frontend architecture  
**Extension:** AI-assisted user experience  
**Status:** Implementation package; validate locally and update evidence before submission.

## 1. Scope
A multi-tenant project workspace with role-aware frontend views and an assistant that answers using only the current user's authorized project context.

## 2. Architecture
- **Next.js App Router / React / TypeScript:** page composition, navigation, responsive layout and browser interactions.
- **Express API:** authentication demo, role checks, tenant scoping, project/task endpoints and assistant endpoint.
- **Data ownership:** this Assessment 01 starter uses in-memory seed data in the API. It is intentionally not the final PostgreSQL design for later assessments.
- **AI boundary:** the assistant route is provider-agnostic at the HTTP boundary. Configure an OpenAI-compatible endpoint through server-side environment variables. Without configuration, it returns a deterministic local fallback and identifies that mode.

## 3. Role behavior
| Role | Intended view and permissions |
|---|---|
| Platform administrator | Platform-wide project/organization visibility in demo data |
| Organization owner | Own organization projects; can create projects |
| Project manager | Own organization projects; can create projects |
| Team member | Own organization projects; can update tasks assigned to them |

The API applies tenant filtering and role checks. The demo login token is a user ID and is not a production-grade JWT. Replace it with secure sessions/JWT, refresh rotation and revocation in the relevant later assessment before production.

## 4. Routes
- `/login` — demo sign-in
- `/dashboard` — overview, project list, project creation for permitted roles, task status updates
- `/assistant` — contextual project assistant, response state, error state, local fallback and recent question history

## 5. Run instructions
See the root `README.md`. Start the API and web app in separate terminals. Demo password for all listed demo users: `worksphere-demo`.

## 6. Security and privacy notes
- API requires a bearer token for protected routes.
- Project and task results are tenant-scoped for non-platform users.
- Team members may update only tasks assigned to their demo user.
- Assistant context is constructed from the same tenant-scoped project list.
- Provider keys are read server-side only.
- Demo accounts, in-memory storage and ID-based tokens are for local assessment demonstration only. Do not deploy with real personal or business data.

## 7. AI failure behavior
The API uses a bounded 12-second timeout for configured provider requests. If the provider is unavailable, the endpoint returns a local snapshot fallback. The UI shows loading and error states. The core project/task UI does not depend on the assistant.

## 8. Design decisions and known limitations
- In-memory data keeps Assessment 01 quick to run; data resets when the API restarts.
- This package does not claim completion of all 15 mandatory assessments.
- No streaming token response is implemented; the UI uses progressive loading and a complete response.
- The cancel control currently stops the UI wait state but does not abort the underlying request; replace with an AbortController ref before claiming true request cancellation.
- The “Helpful” feedback action is a demo interaction and is not persisted.
- Full persistence, production authentication, invitation flows, attachments, audit logs, complete test coverage, deployment hardening and later assessment modules remain out of scope for this first package.

## 9. Evidence to capture
After running locally, capture: each role dashboard, project creation, task status update, tenant isolation (Acme owner must not see Northstar project), assistant response in fallback mode, invalid login/form behavior, and actual test output.
