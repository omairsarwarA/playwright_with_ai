**OTP Automation Test Plan (Mail.tm) - tests/Automation_problems/test_OTP.spec.js**

**Executive Summary:**
- **Purpose:** Verify the end-to-end OTP login flow using a temporary Mail.tm inbox created via API, including OTP delivery, retrieval, and verification in the target web application at `https://practice.expandtesting.com/otp-login`.
- **Scope:** Automated test that: (1) generates a temporary email via Mail.tm API, (2) submits the email to the OTP form, (3) polls the Mail.tm inbox for the OTP, (4) enters the OTP in the site, and (5) verifies successful login.
- **Out of scope:** Mail.tm service availability checks beyond retries, account lifecycle beyond the test, and deep UI styling checks.

**Assumptions / Starting State:**
- Test runs in a fresh browser context (no prior logged-in session).
- The host machine has internet access and can call `https://api.mail.tm`.
- The target page `https://practice.expandtesting.com/otp-login` is reachable and its OTP flow is functional.
- Node environment contains `fetch` (or `node-fetch` is available) as used in the test script.
- The automated test has permission to create temporary accounts on Mail.tm.

**Test Data & Setup:**
- No pre-provisioned accounts required; test dynamically creates a Mail.tm account and uses the returned token.
- Configurable timeouts: mailbox polling max wait (60s default), test-level timeout (increase if CI is slower).

**Success Criteria:**
- OTP is received in the Mail.tm inbox and extracted by the test script.
- The OTP is accepted by the website and the user is redirected or shown a success acknowledgment.
- Test completes without unhandled exceptions and returns a pass.

**Failure Conditions:**
- Mail.tm returns errors (rate limit, 5xx, or invalid payload).
- OTP not received within configured timeout window.
- The website's OTP input or Verify button is not found or does not accept the OTP.
- Network issues preventing connections to Mail.tm or the target site.

**Test Scenarios**

### 1) Happy Path — Generate email, receive OTP, verify login
- **Assumptions:** Fresh environment, Mail.tm and target site are up.
- **Steps:**
  1. Call Mail.tm domains endpoint and select a domain.
  2. Create a temporary Mail.tm account (POST /accounts) with random username and password.
  3. Authenticate to Mail.tm and retrieve JWT token (POST /token).
  4. Open `https://practice.expandtesting.com/otp-login` in a new browser page.
  5. Fill the email/OTP input with the generated temp email and click `Send OTP Code`.
  6. Poll Mail.tm `/messages` endpoint until a message arrives. Fetch the full message and extract OTP by regex (4–6 digit code).
  7. Enter the extracted OTP into the verification field and click `Verify`.
  8. Assert success via one of: visible success message (e.g., "Logged in successfully", "Welcome", "OTP Verified") or navigation away from the otp-login page.
- **Expected Result:** OTP is found, entered, verification succeeds, and test passes.
- **Success Criteria:** Test returns PASS and logs the temporary email and OTP.

### 2) Negative — OTP not received within timeout
- **Assumptions:** Mail.tm may be delayed or blocked.
- **Steps:**
  1. Perform steps 1–5 from the Happy Path.
  2. Poll Mail.tm for messages until configured max wait is reached (e.g., 60s).
- **Expected Result:** No OTP arrives within timeout; test should fail gracefully and emit a clear error message: "OTP not received within X seconds".
- **Success Criteria:** Test fails with a clear diagnostic message; mailbox and token saved to logs for post-mortem.

### 3) Negative — OTP malformed or not found by regex
- **Assumptions:** Email body format changes or contains non-standard OTP formatting.
- **Steps:**
  1. Complete steps up to message retrieval.
  2. Attempt to extract a 4–6 digit OTP via regex. If extraction fails, attempt alternative parsing (e.g., look for numeric groups, or fetch HTML body).
- **Expected Result:** If no numeric OTP extracted, test fails with explanatory logs showing the received message body for debugging.
- **Success Criteria:** Test fails with message body captured in logs.

### 4) Negative — Incorrect OTP submission path
- **Assumptions:** UI structure changes (different input label, placeholder or button text).
- **Steps:**
  1. After receiving the OTP, attempt to locate the OTP input using a prioritized list of selectors (role/placeholder/id/name). If none found, use DOM fallback to set the input value and dispatch input/change events.
  2. Click the verify button (try several role/button text variants).
- **Expected Result:** Either the OTP field is filled and the verification proceeds, or the test fails with details on missing selectors and DOM snapshot.
- **Success Criteria:** Robust element detection; when detection fails, test logs DOM hints for dev investigation.

### 5) Edge Case — Mail.tm account creation error or rate limit
- **Assumptions:** Mail.tm may return 4xx/429/5xx.
- **Steps:**
  1. Attempt to create account. If HTTP status is 429 or >=500, retry with exponential backoff up to N times.
  2. If still failing, abort test with a clear diagnostic.
- **Expected Result:** Retry logic handles transient failures; persistent failures cause a controlled abort.
- **Success Criteria:** Failures logged with HTTP status and response body.

**Automation / Implementation Notes:**
- Use explicit waits appropriately (`waitForLoadState('networkidle')` after actions that trigger network calls).
- Use a mailbox poll interval (e.g., 5s) and total timeout (configurable, default 60s) to balance speed vs reliability.
- When locating elements, prefer role-based selectors but include fallbacks (id, name, placeholder, XPath). If an element is present but not visible, dispatch an input event via `page.evaluate` as a fallback.
- Make test-level timeout configurable (`test.setTimeout(...)`) to accommodate CI slowness.
- Capture and save useful artifacts on failure: page HTML snapshot, console logs, Mail.tm last message body, generated email address, and token (sanitized if required).

**Reporting / Artifacts:**
- On success: console log the temporary email and OTP (if allowed); attach page trace or screenshots if configured.
- On failure: include page HTML snapshot and the Mail.tm message body for diagnostics.

**Cleanup:**
- Mail.tm accounts may remain; note that Mail.tm may garbage-collect accounts automatically. If desired, implement account deletion via Mail.tm API (not included in the current test code).

**Test Execution Commands (Windows PowerShell):**
```powershell
# Run the single OTP test file
npx playwright test tests/Automation_problems/test_OTP.spec.js

# Run the single test by name
npx playwright test tests/Automation_problems/test_OTP.spec.js -g "Automate OTP using Mail.tm"
```

**Notes & Next Steps:**
- If tests run flaky in CI, increase `test.setTimeout(...)` and mailbox polling `maxWait`.
- If Mail.tm rate-limiting becomes a blocker, consider an alternative temp-mail provider or self-hosted test mail sink.

*End of test plan.*
