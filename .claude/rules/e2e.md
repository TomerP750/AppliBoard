# E2E test rules (Playwright)

E2E tests drive the real app in a browser. They are slow and break easily, so they cover only the flows that would leave a user stuck if they broke. Everything else is tested in backend tests (see the `backend-test` skill).

## When to add or update an E2E test

Add or update one only when a change adds or changes one of these flows. Test the main success path, one test per flow:

| Area | Flows |
| --- | --- |
| **Auth** | Sign up → dashboard. Log in → dashboard. Reload → still logged in. Log out → a protected page redirects to login. |
| **Job applications** | Create → shows in the list. Edit (e.g. status) → change shows. Delete → gone from the list. |
| **Account** | Change password → log in with the new one. Delete account → can no longer log in. |

Don't add E2E tests for anything else: validation messages, filters, sorting, single form fields, notifications, analytics, display settings, or edge cases. If a change doesn't touch a flow in the table, no E2E test is needed.

## How to write them

- Java + Playwright (`com.microsoft.playwright`), in `appliboard/src/test/java/com/backend/appliboard/e2e/`, one `<Area>E2ETest` class per area, following `AuthE2ETest`.
- One shared browser per class; a new `BrowserContext` per test, so cookies and storage never leak between tests.
- Find elements the way a user does: `getByRole`, then `getByLabel`, then `getByText`. No CSS or XPath selectors.
- Assert with Playwright's `assertThat` (it retries). Never use `Thread.sleep`.
- Each test creates its own data (e.g. a unique email per run) and doesn't depend on another test or on existing data.
- Never call the real AI API (CV helper, AI summary). Leave those features out of E2E.
- E2E tests need the frontend and backend running. Write them when asked; run them only when asked.
