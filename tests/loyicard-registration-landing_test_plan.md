# LoyiCard — Registration Landing (Popup) Test Plan

## Executive Summary
This test plan covers the automated flow implemented by the provided Playwright script: logging into the LoyiCard sandbox, navigating to "My Cards", opening the Action menu, launching the "Registration Landing" popup, and filling/submitting the registration form in the popup. The goal is to verify the popup behavior, form field validation, country/phone selection, consent checkbox handling, and final navigation/confirmation.

**Scope:**
- Functional validation of the registration-landing popup and its form submission flow.
- Verification of popup window handling (popup opens, fields are accessible, submission succeeds, navigation/redirect occurs).

**Out of scope:**
- Backend verification beyond UI confirmation (no API contract testing here).
- CAPTCHA or anti-bot workarounds; assume sandbox test accounts or disabled CAPTCHA.

---

## Assumptions (Starting State)
- Tester starts from a clean session (fresh browser context).
- Valid login credentials are available: `devnerdqa1@outlook.com` / `Usa@12345` (or set via env vars if needed).
- The sandbox site `https://sandbox.loyicard.com` is reachable and allows popups in the test environment.
- The user running tests has permission to open the specified card's Action menu and the "Registration Landing" option.
- Test data (e.g., `omairjeekhan@yopmail.com`) is acceptable for the sandbox environment and will not be blocked by uniqueness constraints.

---

## Application Overview
- Entry point: `https://sandbox.loyicard.com/en/login`.
- After login: user navigates to `My Cards` and interacts with an Action menu on a card.
- The flow opens a new popup (window) for the Registration Landing page, where the user fills a localized form (Spanish labels in the sample) and submits.
- Successful submission redirects to or opens a page with a registration landing link (`/en/p/<id>` in the sample code).

---

## Test Scenarios
Each scenario is independent and assumes the Starting State above. Run scenarios in any order, but keep tests isolated (fresh browser context) to avoid side effects.

### 1. Happy Path — Open Registration Landing Popup and Submit
**Purpose:** Verify the full end-to-end flow works and the popup form can be completed and submitted successfully.

**Preconditions:** Logged out or fresh browser.

**Steps:**
1. Navigate to `https://sandbox.loyicard.com/en/login`.
2. Enter `devnerdqa1@outlook.com` into `Email or Username` and `Usa@12345` into `Password`.
3. Click `Login` button.
4. After login, click the `My Cards` link.
5. Click the `Action` button for a card and choose `Registration Landing` from the menu.
6. Wait for the popup window to open (listen for `popup` event).
7. In the popup, fill `Nombre *` with `Omair jee`.
8. Fill `Apellidos *` with `khan`.
9. Fill `Email *` with `omairjeekhan@yopmail.com`.
10. Open the country combobox and select `Pakistan (‫پاکستان‬‎)`.
11. Fill `Teléfono *` with `090078601`.
12. Click the text `I have read and agree to the` (to check the terms consent checkbox).
13. Click `OK` and then `Registrarse`.
14. Verify the popup navigates to or the main page opens the target registration URL (e.g., `https://sandbox.loyicard.com/en/p/gKq90MpK`).

**Expected Results:**
- Popup opens successfully and becomes controllable by the test.
- All required fields accept input and display the entered values.
- Country selection updates the phone prefix accordingly.
- Consent checkbox toggles on click.
- Submission completes without errors and final navigation or confirmation page is reachable.

**Success Criteria:**
- The test detects the popup, fills it, submits, and a final registration landing URL is reached or a success confirmation is visible.

**Failure Conditions:**
- Popup did not open or was blocked.
- Required fields are missing or not focusable.
- Submission errors appear (validation errors or server errors).

---

### 2. Popup Handling — Ensure Popup Lifecycle is Managed
**Purpose:** Validate the test can handle popup lifecycle (open, interact, close) reliably.

**Steps:**
1. Repeat Steps 1–6 from Happy Path.
2. After popup opens, assert its URL is not `about:blank` and that it has the expected form elements.
3. Close the popup without submitting and return to the main page.
4. Re-open the popup and repeat a minimal field fill.

**Expected Results:**
- Popup `page` object is available to the test and can be used to query locators.
- Closing and reopening works without stale references.

**Success Criteria:**
- No uncaught exceptions related to popup handles; test can re-acquire popup references.

**Failure Conditions:**
- Orphaned handles or `Target closed` errors after closing the popup.

---

### 3. Validation — Missing Required Fields
**Purpose:** Ensure validation prevents submission when required fields are missing.

**Steps:**
1. Open popup (Steps 1–6 of Happy Path).
2. Leave `Nombre *` blank, fill other fields validly, accept terms.
3. Click `Registrarse`.

**Expected Results:**
- The form shows validation error messages and submission is blocked.
- No redirect occurs.

**Success Criteria:**
- Validation UI appears for `Nombre *` or a general required-field message is shown.

**Failure Conditions:**
- Form submits despite missing required fields.

---

### 4. Validation — Invalid Email
**Purpose:** Ensure invalid email addresses are rejected by UI validation.

**Steps:**
1. Open popup and fill fields but set `Email *` to `invalid-email-format`.
2. Attempt to submit.

**Expected Results:**
- Inline validation or server-side validation prevents submission.
- Clear validation message is displayed near the email field.

**Failure Conditions:**
- Form accepts invalid email and proceeds to the success/redirect state.

---

### 5. Country/Phone Prefix Behavior
**Purpose:** Verify selecting a country updates the phone prefix and accepts country-specific formats.

**Steps:**
1. Open popup and click the country combobox.
2. Select a different country (e.g., `Pakistan (‫پاکستان‬‎)`).
3. Verify the phone prefix shown in the UI updates accordingly.
4. Enter a sample phone number and submit if other required fields are valid.

**Expected Results:**
- Country change updates any displayed prefix or validation rules.
- Phone field accepts the entered number.

**Failure Conditions:**
- Country selector is unresponsive or the prefix does not update.

---

### 6. Terms Consent Toggle Robustness
**Purpose:** Ensure the consent control (the `I have read and agree to the` element) can be toggled reliably.

**Steps:**
1. Open popup.
2. Click the `I have read and agree to the` text once and verify the underlying checkbox is checked.
3. Click again and ensure it can be unchecked (if applicable).

**Expected Results:**
- The checkbox toggles state consistently with clicks on the label or the visible text.

**Failure Conditions:**
- Clicking the text does not change checkbox state, preventing submission.

---

### 7. Edge Case — Popup Blocked by Browser
**Purpose:** Document behavior and mitigation when popup is blocked by the browser.

**Steps:**
1. Configure a popup blocker or run the test in an environment that blocks popups.
2. Attempt the Happy Path flow.

**Expected Results:**
- Test should detect the absence of a popup (no `popup` event) and fail with a clear message that popup was blocked.

**Mitigation:**
- Run tests with Playwright `headless: false` or configure the browser context to allow popups; run in CI with appropriate flags that do not block popups.

---

## Test Data
- Login: `devnerdqa1@outlook.com` / `Usa@12345` (as used in script)
- Registration form:
  - `Nombre *`: `Omair jee`
  - `Apellidos *`: `khan`
  - `Email *`: `omairjeekhan@yopmail.com`
  - Country: `Pakistan (‫پاکستان‬‎)`
  - `Teléfono *`: `090078601`

Note: Use disposable/test email addresses in sandbox to avoid polluting production data.

---

## Test Stability Recommendations
- Add explicit waits for the popup via `page.waitForEvent('popup')` as the script does.
- Use `expect(popup.locator('<selector>')).toBeVisible({ timeout: <ms> })` before interacting with fields.
- Increase timeouts for slow networks or CI (e.g., `test.setTimeout(180000)`).
- Prefer role-based selectors but include fallback locators (labels, input IDs) to handle localized text.

---

## Success Criteria for Overall Test Plan
- The registration landing popup opens and accepts valid values consistently.
- Required-field validation works correctly.
- Country and phone controls behave according to the selected country.
- Submission leads to the expected target URL or success confirmation.

## Failure Conditions and Troubleshooting
- If popup does not open: ensure browser allows popups in test environment; check if the Action menu item triggers a client-side route instead of a popup.
- If fields are not found: verify localization differences (labels in Spanish), and add fallback selectors (IDs, placeholders).
- If submission fails intermittently: capture network logs and server responses for the registration POST to diagnose server-side issues.

---

## Appendix — Quick Test Steps (for manual testers)
1. Login at `https://sandbox.loyicard.com/en/login`.
2. Go to `My Cards`.
3. `Action` → `Registration Landing`.
4. When popup opens: fill required fields, accept terms, click `Registrarse`.
5. Verify final landing page appears or confirm success message.

---

*File generated: `tests/loyicard-registration-landing_test_plan.md`*
