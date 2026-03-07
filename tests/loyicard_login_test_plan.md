# LoyiCard Login Page - Test Plan

## Application Overview

The LoyiCard Login page allows existing users to authenticate and access their account dashboard. Typical elements include:

- Email input
- Password input
- Login / Sign In button
- "Remember me" checkbox (if available)
- "Forgot password" link
- Links to Sign Up / Register and Terms/Privacy
- Possible reCAPTCHA on suspicious activity

This test plan describes step-by-step manual test scenarios and verification steps to confirm successful login and handle common negative and edge cases.

---

## Assumptions

- Test environment URL: https://sandbox.loyicard.com/en/login
- A valid test account exists (or can be created) with known credentials: email and password
- JavaScript, cookies, and network are enabled
- Tests are run on a fresh/blank browser state unless otherwise stated
- If the site shows reCAPTCHA, manual verification or a test bypass is required

---

## Test Data

- Valid credentials (example):
  - Email: `qa.test.user+login@example.com`
  - Password: `SecurePass123`
- Invalid email formats: `invalidemail`, `user@` etc.
- Incorrect password: `WrongPass123`
- Edge emails: `user+test@example.com`, very long email addresses

---

## Success Criteria

- User can log in with valid credentials and reach the dashboard or see a welcome message
- Login with invalid credentials is rejected with a clear error message
- UI elements are accessible and responsive across devices
- Required security and UX behaviour (e.g., password masking, forgot password flow) function correctly

---

## Test Scenarios

### 1. Happy Path — Successful Login

**Starting state:** Fresh browser session, not logged in.

**Steps:**
1. Open browser and navigate to `https://sandbox.loyicard.com/en/login`
2. Verify page title and that Email and Password fields are visible
3. Click the Email input and type a valid email (e.g., `qa.test.user+login@example.com`)
4. Click the Password input and type the correct password (e.g., `SecurePass123`)
5. (Optional) Check the "Remember me" checkbox if present
6. Click the "Login" or "Sign In" button
7. Wait for the page to respond and for navigation/feedback

**Expected results:**
- The page accepts the credentials and either redirects to the dashboard (URL includes `/dashboard` or similar) or shows a clear welcome/landing message (e.g., "Welcome, <FirstName>")
- User-specific elements are visible (profile avatar, account menu)
- No login error message is displayed

**Success criteria:** Tester reaches the account dashboard or sees a welcome message confirming authentication.

---

### 2. Negative Case — Incorrect Password

**Starting state:** Fresh browser session.

**Steps:**
1. Navigate to the login page
2. Enter a valid email in the Email field
3. Enter an incorrect password in the Password field
4. Click the Login button

**Expected results:**
- Login is rejected
- A clear error message appears (e.g., "Incorrect email or password")
- Password input remains masked
- The Email field may retain input for correction
- No redirect to dashboard occurs

---

### 3. Negative Case — Invalid Email Format

**Starting state:** Fresh browser session.

**Steps:**
1. Navigate to the login page
2. Enter an invalid email string (e.g., `invalidemail`) in the Email field
3. Enter any password in the Password field
4. Click the Login button

**Expected results:**
- A validation message appears indicating invalid email format (client-side or server-side)
- Form does not submit successfully
- User remains on the login page

---

### 4. Negative Case — Empty Required Fields

**Starting state:** Fresh browser session.

**Steps:**
1. Navigate to the login page
2. Leave Email and/or Password empty
3. Click the Login button

**Expected results:**
- Client-side validation prevents submission (or server returns error)
- Clear messages appear next to the empty field(s) (e.g., "Email is required")
- User remains on the login page

---

### 5. Forgot Password Flow

**Starting state:** Fresh browser session.

**Steps:**
1. Navigate to the login page
2. Click the "Forgot password" link
3. Enter the registered email address on the recovery page
4. Submit the password recovery request
5. Check that a success message appears (e.g., "Check your email for reset instructions")
6. Verify a reset email arrives in the test inbox and that the reset link works (manual/email service required)

**Expected results:**
- Password recovery flow initiates and provides feedback
- Reset email is received and reset link leads to password reset page
- New password can be set and used to log in

---

### 6. Remember Me Behaviour

**Starting state:** Fresh browser session.

**Steps:**
1. Navigate to the login page
2. Enter valid credentials
3. Tick "Remember me" if present
4. Click Login
5. Close the browser or tab and re-open the login page

**Expected results:**
- If "Remember me" is supported, the user remains logged in or the email is pre-filled depending on implementation
- If not supported, ensure clear behaviour is documented

---

### 7. reCAPTCHA / Bot Protection

**Starting state:** Fresh browser session.

**Steps:**
1. Attempt multiple failed logins or trigger behaviour that may show reCAPTCHA
2. Observe if reCAPTCHA challenge appears
3. If reCAPTCHA appears, verify it behaves correctly (manual interaction required in most cases)

**Expected results:**
- Bot-protection controls appear when expected
- Login is blocked until challenge is satisfied
- Appropriate messaging is displayed for blocked attempts

---

### 8. Accessibility Checks

**Starting state:** Fresh browser session.

**Steps:**
1. Open the login page
2. Use the Tab key to navigate through inputs and buttons in logical order
3. Verify that focus states are visible and that pressing Enter on the Login button triggers form submission
4. Inspect that inputs have labels or ARIA labels for screen readers

**Expected results:**
- All interactive elements reachable by keyboard
- Focus order is logical
- Screen readers can identify fields and buttons
- Errors are announced to assistive technologies

---

### 9. Responsive / Cross-Browser Tests

**Starting state:** Fresh browser session on various devices/screen sizes.

**Steps:**
1. Verify the login page layout on desktop (e.g., 1920x1080)
2. Verify the page on tablet and mobile viewports (e.g., 768x1024, 375x667)
3. Test on supported browsers: Chrome, Firefox, Edge, Safari

**Expected results:**
- Page layout adapts and is usable on all sizes
- Inputs and buttons remain accessible on small screens
- No overlapping or layout breakage

---

### 10. Security & Session Tests

**Starting state:** Fresh browser session.

**Steps & checks:**
- Verify password input is masked and not stored in localStorage/sessionStorage
- Verify session cookie attributes (Secure, HttpOnly, SameSite) where applicable (requires dev tools)
- Confirm logout clears session and redirects to login

**Expected results:**
- Password mask enabled
- Sensitive tokens are not exposed to client-side scripts
- Logout ends the session and prevents access to dashboard without re-login

---

## Execution Notes & Test Data Management

- Use unique test accounts when possible. Mark or tag accounts created for automated tests.
- Keep a list of valid test credentials and rotate them if shared across teams.
- reCAPTCHA in sandbox may behave differently; coordinate with development to enable test keys or bypass
- For automated runs: mock or disable reCAPTCHA in the test environment, or use test API keys if available

---

## Logging and Reporting

- Record actual vs expected results for each test case.
- Capture screenshots for failures and attach HTML/console logs where relevant.
- Include the test account email used in each run in the test report.

---

## Quick Sanity Checklist (run before executing test cases)

- [ ] Test environment reachable: `https://sandbox.loyicard.com/en/login`
- [ ] Test credentials available
- [ ] Browser cache/cookies cleared (fresh state)
- [ ] reCAPTCHA test mode configured (if running automated tests)

---

## Contact / Notes

If you need this plan converted into Playwright test code (JS/TS) or automated test cases, I can generate test files that implement the happy path and the selected negative cases. Please specify whether reCAPTCHA should be bypassed or a test key is available.
