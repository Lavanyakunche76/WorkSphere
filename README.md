# WorkSphere — Project 01 (Assessment 01)

A runnable starter implementation for **Assessment 01 — Frontend architecture** and its **AI-assisted user experience extension**.

## What is included
- Next.js App Router + TypeScript frontend with role-aware navigation.
- Four role views: platform administrator, organization owner, project manager, team member.
- Express API with demo authentication, server-side role checks, tenant-scoped project/task reads and writes.
- AI assistant endpoint with an optional OpenAI-compatible provider and deterministic fallback when no provider is configured.
- Vitest/RTL frontend test setup and Node's built-in test runner for API tests.
- Docker Compose for local development, plus architecture and assessment documentation.

## Important scope and limitations
This is an **Assessment 01 implementation**, not a claim that all 15 WorkSphere assessments are complete. The API uses in-memory demo data and demo credentials so the first assessment can be run without configuring PostgreSQL. Data resets when the API restarts. It is not production-ready and does not yet implement the complete enterprise platform, persistent multi-tenant database, refresh-token rotation, invitations, audit infrastructure, or all later assessment modules. These belong to later assessments and/or production hardening.

The assistant can call an OpenAI-compatible chat-completions endpoint when configured. Without credentials it uses a clearly identified deterministic local fallback; do not describe fallback responses as live LLM output.

## Requirements
- Node.js 20+
- npm 10+
- (Optional) Docker Desktop

## Run locally
Open two terminals.

### 1. Start the API
```bash
cd apps/api
cp .env.example .env
npm install
npm run dev
```
API: http://localhost:4000
Health: http://localhost:4000/health

### 2. Start the web app
```bash
cd apps/web
npm install
npm run dev
```
Web: http://localhost:3000

If using a hosted API, set `NEXT_PUBLIC_API_URL` in `apps/web/.env.local`. The default is `http://localhost:4000`.

## Demo accounts
All passwords are `worksphere-demo`.
- `admin@worksphere.demo` — platform_admin
- `owner@acme.demo` — org_owner
- `manager@acme.demo` — project_manager
- `member@acme.demo` — team_member

These are demonstration accounts only. Replace them with proper identity management before production.

## Optional live AI provider
In `apps/api/.env`, configure:
```env
AI_PROVIDER=openai-compatible
AI_BASE_URL=https://api.openai.com/v1
AI_API_KEY=your_key_here
AI_MODEL=gpt-4o-mini
```
Keep the key on the server. Never add it to `NEXT_PUBLIC_*` variables or commit `.env`.

## Tests
```bash
cd apps/api
npm install
npm test
```
```bash
cd apps/web
npm install
npm test
```
Record the actual terminal output and replace placeholders in `docs/ASSESSMENT_01_TEST_EVIDENCE.md` before submitting.

## GitHub and deployment
Create your own repository, then:
```bash
git init
git add .
git commit -m "Build WorkSphere assessment 01"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/worksphere-project-01.git
git push -u origin main
```
Deploy the API and frontend separately (or use the included Docker Compose for a VM). Set the frontend's `NEXT_PUBLIC_API_URL` to the deployed API URL and configure CORS in the API. Verify the deployed login, role views, project/task actions and assistant before recording a demo.

## Submission
1. `docs/ASSESSMENT_01_DOCUMENTATION.md`
2. `docs/ASSESSMENT_01_TEST_EVIDENCE.md` (complete with real test output)
3. GitHub repository URL
4. Deployed application URL
5. Loom/YouTube demonstration URL

Do not submit example URLs or claim tests passed unless you have run them.
