# WorkSphere — Assessment 01 Test Evidence

**Status: Run-required evidence template.** This file deliberately does not claim tests passed. Run the commands below and paste the real output, date, commit hash and screenshots before submission.

## Environment record
- Commit SHA: `[fill after commit]`
- Node.js: `[node --version]`
- npm: `[npm --version]`
- Browser: `[browser and version]`
- Date: `[YYYY-MM-DD]`

## Test cases to execute
| ID | Scenario | Expected result | Actual result |
|---|---|---|---|
| A01-01 | API health | HTTP 200 and status `ok` | Pending |
| A01-02 | Invalid login payload | HTTP 400 safe validation error | Pending |
| A01-03 | Valid Acme owner login | Returns demo token and safe user object | Pending |
| A01-04 | Tenant isolation | Acme owner cannot see Northstar project | Pending |
| A01-05 | Unauthenticated task request | HTTP 401 | Pending |
| A01-06 | Project creation with short name | HTTP 400 | Pending |
| A01-07 | Team member updates own task | Accepted for assigned task | Pending |
| A01-08 | Team member updates another user's task | HTTP 403 | Pending |
| A01-09 | Assistant without configured provider | Explicit local fallback response | Pending |
| A01-10 | Assistant invalid/empty question | HTTP 400 | Pending |

## Run tests
API:
```bash
cd apps/api
npm install
npm test
```
Frontend:
```bash
cd apps/web
npm install
npm test
```

## Actual test summary
- API tests passed: `[fill from terminal output]`
- API tests failed: `[fill from terminal output]`
- Frontend tests passed: `[fill from terminal output]`
- Frontend tests failed: `[fill from terminal output]`
- CI run URL: `[if configured]`

## Evidence attachments
Add genuine screenshots or links:
1. Role-specific dashboard(s): `[file/link]`
2. Project creation and task update: `[file/link]`
3. Tenant isolation check: `[file/link]`
4. Assistant fallback and provider mode if configured: `[file/link]`
5. Terminal/CI test output: `[file/link]`

## Known limitations
See `ASSESSMENT_01_DOCUMENTATION.md`, section 8. Do not hide known limitations. Update this section if you discover additional issues.
