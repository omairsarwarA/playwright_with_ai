# LoyiCard — Voucher Creation to Redemption Test Plan

## Executive Summary
This plan describes end-to-end tests for the Voucher workflow exercised by the provided Playwright script: login → Campaigns → Vouchers → create voucher → configure redemption → assign voucher to customer → resend/view online card → redeem via online card popup. The plan covers the happy path, edge cases, validation checks, and stability recommendations for automated execution in sandbox environments.

**Scope:**
- Functional verification of voucher creation, configuration, assignment to a customer, and redemption via the online card flow.
- Popup handling for the online card and redemption interactions.

**Out of scope:**
- Payment gateway integration and backend reconciliation beyond UI confirmation.
- reCAPTCHA or other anti-bot protections.

---

## Assumptions (Starting State)
- Tests run in a fresh browser context with no prior session storage or cookies.
- Test user credentials are valid: `devnerdqa1@outlook.com` / `Usa@12345` (or provided via env vars).
- The sandbox `https://sandbox.loyicard.com` is reachable and allows popups.
- The test account has required permissions to create vouchers, modify campaigns, and access customers.
- Test data such as customer `Test Voucher Customer` exists or can be created as part of setup.

---

## Application Overview
- Entry point: `https://sandbox.loyicard.com/en/login`.
- Navigation: `Campaigns` → `Vouchers` → New Voucher flow.
- Voucher settings include: name, redemption mode, validity dates, assignment to customers, and delivery (resend/view online card).
- Redemption via online card opens a popup where user selects the online card action and redeems, producing a voucher code (e.g., `COD8060`).

---

## Test Scenarios
Each scenario assumes a clean starting state. Tests should be independent and idempotent where possible.

### 1. Happy Path — Create, Configure, Assign, Resend & Redeem Voucher
**Purpose:** Verify full end-to-end voucher lifecycle works.

**Preconditions:** Logged out; the `Test Voucher Customer` exists.

**Steps:**
1. Navigate to `https://sandbox.loyicard.com/en/login`.
2. Login with provided credentials.
3. Click `Campaigns` → `Vouchers`.
4. Click `New Voucher`.
5. Fill `reward_name` with a unique name (e.g., `test voucher customer <timestamp>`).
6. Click `Create` then `Save` to create the voucher.
7. Go to `Redemption` tab and set `reward__redeem_mode` to the desired value (`2` in the script).
8. Click `Save`.
9. Navigate to the organization/customer menu: `test` → `Customers` → `Test Voucher Customer`.
10. Go to `Rewards & Vouchers` and click `Add Reward / Voucher`.
11. Select the created voucher by `reward_id` and set validity/start/end dates (using date pickers).
12. Set recipient scope (e.g., `Location / App User - -`) and confirm the selected reward label.
13. Click `Save` to assign the voucher to the customer.
14. Click `Resend` (or `Resend` link) and `View the Online Card` — expect a popup.
15. In the popup: open the card menu (`...`), choose the online card action (e.g., `test voucher customer: CLICK`), click `CLICK TO REDEEM`, acknowledge `OK` if shown, and verify the redemption code (e.g., `COD8060`) is visible.

**Expected Results:**
- Voucher is created and saved without errors.
- Redemption mode is applied and saved.
- The voucher is assigned to `Test Voucher Customer` with the selected date range.
- The online card popup opens and redemption flow returns a visible voucher code.

**Success Criteria:**
- All UI confirmations and final redemption code are visible. The test asserts the code element exists and matches the expected format.

**Failure Conditions:**
- Creation/save failures, missing or disabled UI elements, popup blocked, or redemption fails with server errors.

---

### 2. Validation — Missing Required Fields on New Voucher
**Purpose:** Ensure server/UI validation blocks creation when required fields are missing.

**Steps:**
1. Start New Voucher but leave `reward_name` blank.
2. Click `Create` or `Save`.

**Expected Results:**
- Form validation prevents creation and displays an inline error for the required field.

**Failure Conditions:**
- Voucher is created with empty name or no validation message appears.

---

### 3. Date Range Edge Cases
**Purpose:** Validate date picker behavior for start/end dates and overlapping assignments.

**Steps:**
1. Assign a voucher with end date earlier than start date.
2. Assign a voucher with the same start and end date.
3. Assign multiple vouchers with overlapping ranges to the same customer.

**Expected Results:**
- The UI prevents invalid ranges or shows clear validation messages; overlapping assignment behavior is documented.

---

### 4. Permission & Access Control
**Purpose:** Verify users without campaign or voucher permissions cannot create/assign vouchers.

**Steps:**
1. Login as a limited user (if available) and try to access `Campaigns` → `Vouchers`.

**Expected Results:**
- Access is denied or UI elements for create/assign actions are hidden/disabled.

---

### 5. Popup Handling Robustness
**Purpose:** Ensure tests handle the online card popup reliably.

**Steps:**
1. Trigger `View the Online Card` and verify the `popup` event is received.
2. Interact with popup elements (menu, click-to-redeem, OK) and close the popup.
3. Re-open popup and re-validate.

**Expected Results:**
- Popup opens, is controllable by the test, and can be closed and re-acquired without stale handles.

**Failure Conditions:**
- Popup blocked by browser or stale references used after close.

---

## Test Data
- **Login:** `devnerdqa1@outlook.com` / `Usa@12345`
- **Voucher name:** `test voucher customer <timestamp>` (unique per run)
- **Customer:** `Test Voucher Customer`
- **Reward id sample:** `1704` (script uses — validate this ID exists in environment)
- **Phone/email:** Use test-safe values where needed

---

## Stability & Automation Recommendations
- **Unique names:** Append timestamps to `reward_name` to avoid collisions.
- **Popup handling:** Attach `page.waitForEvent('popup')` before clicking actions that open popups; add fallback to same-page navigation where applicable.
- **Selectors:** Prefer role-based selectors; add localized/text fallbacks for labels or use stable attributes/IDs like `#reward_name`, `#reward_id`.
- **Avoid brittle waits:** Use Playwright's `expect(locator).toBeVisible()` or `toHaveText()` rather than fixed timeouts.
- **Retries/Timeouts:** Increase test timeout for slow CI (e.g., `test.setTimeout(180000)`) and enable retries for flaky network-dependent steps.
- **Cleanup:** Optionally delete created vouchers after test run via UI or API to keep sandbox clean.

---

## Troubleshooting & Failure Capture
- Capture Playwright trace and screenshots on failure by configuring `trace: 'on-first-retry'` and `screenshot: 'only-on-failure'` in `playwright.config.js`.
- Log UI text and network responses where assignment or redemption fails.

---

## Manual Quick Steps (for exploratory/manual testers)
- Login → Campaigns → Vouchers → New Voucher → fill name → Create → Save → Redemption tab → set mode → Save → Customers → select customer → Rewards & Vouchers → Add Reward → select reward and dates → Save → Resend → View the Online Card → redeem.

---

## Deliverables
- **Test Plan file:** `tests/loyicard-voucher-end-to-end_test_plan.md` (this file)
- **Automated spec reference:** Consider adding `tests/loyicard-voucher-end-to-end.spec.js` derived from this plan for CI runs.

---

*File generated for QA automation use.*
