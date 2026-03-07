# OrangeHRM Login Page - Comprehensive Test Plan

## Application Overview

The OrangeHRM login page is the entry point for the Human Resources Management system. It provides authentication functionality for users to access the HR management system. The login page includes:

- **Login Form**: Username and password input fields
- **Sign In Button**: Initiates the authentication process
- **Form Validation**: Real-time validation of input fields
- **Error Messaging**: User feedback for authentication failures and validation errors
- **Remember Me Feature**: Option to store login credentials (if available)
- **Branding**: OrangeHRM logo and company branding

## Test Scenarios

### 1. Valid Login Scenarios

#### 1.1 Successful Login with Valid Credentials
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page at `https://opensource-demo.orangehrmlive.com/web/index.php/auth/login`
2. Verify the login page loads successfully with username and password input fields visible
3. Click on the Username input field
4. Type "Admin" in the username field
5. Click on the Password input field
6. Type "admin123" in the password field
7. Click the "Sign In" button
8. Wait for the page to redirect

**Expected Results:**
- Login form is displayed without errors
- Username "Admin" is entered in the username field
- Password "admin123" is entered in the password field (masked display)
- "Sign In" button is clickable
- User is redirected to the dashboard/home page
- User is successfully authenticated
- Navigation menu becomes available
- Session is established

**Success Criteria:**
- User successfully logs in and is redirected away from the login page
- Dashboard or home page is displayed
- User profile/name appears in the header (if available)

---

### 2. Invalid Credential Scenarios

#### 2.1 Login with Invalid Username
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "InvalidUser" in the username field
4. Click on the Password input field
5. Type "admin123" in the password field
6. Click the "Sign In" button
7. Wait for the response

**Expected Results:**
- An error message is displayed on the login form
- Error message indicates invalid credentials (e.g., "Invalid credentials")
- User remains on the login page
- Password field is cleared or masked
- Login form is still interactive for retry

**Success Criteria:**
- Error message is displayed
- User is NOT redirected to the dashboard
- Error message is clear and helpful

---

#### 2.2 Login with Invalid Password
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Click on the Password input field
5. Type "wrongpassword" in the password field
6. Click the "Sign In" button
7. Wait for the response

**Expected Results:**
- An error message is displayed on the login form
- Error message indicates invalid credentials
- User remains on the login page
- Both input fields maintain their values (or password is cleared)
- Login form is still interactive for retry

**Success Criteria:**
- Error message is displayed
- User is NOT redirected to the dashboard
- Login attempt is rejected

---

#### 2.3 Login with Both Invalid Username and Password
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "WrongUser" in the username field
3. Enter "WrongPassword" in the password field
4. Click the "Sign In" button
5. Wait for the response

**Expected Results:**
- An error message is displayed on the login form
- Error message indicates invalid credentials
- User remains on the login page
- Login form is still interactive for retry

**Success Criteria:**
- Error message is displayed appropriately
- User is NOT authenticated

---

### 3. Empty Field Scenarios

#### 3.1 Submit Form with Empty Username Field
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Leave the Username input field empty
3. Click on the Password input field
4. Type "admin123" in the password field
5. Click the "Sign In" button
6. Observe the validation behavior

**Expected Results:**
- A validation error message is displayed for the username field
- Error message indicates username is required (e.g., "Required")
- User is NOT redirected
- "Sign In" button may be disabled or form submission is prevented
- Password field retains its value

**Success Criteria:**
- Validation error is displayed
- Form submission is prevented
- Clear error message for missing username

---

#### 3.2 Submit Form with Empty Password Field
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Leave the Password input field empty
5. Click the "Sign In" button
6. Observe the validation behavior

**Expected Results:**
- A validation error message is displayed for the password field
- Error message indicates password is required (e.g., "Required")
- User is NOT redirected
- "Sign In" button may be disabled or form submission is prevented
- Username field retains its value

**Success Criteria:**
- Validation error is displayed
- Form submission is prevented
- Clear error message for missing password

---

#### 3.3 Submit Form with Both Username and Password Fields Empty
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Verify both Username and Password fields are empty
3. Click the "Sign In" button
4. Observe the validation behavior

**Expected Results:**
- Validation error messages are displayed for both fields
- Error messages indicate that username and password are required
- User is NOT redirected
- Login form is still interactive
- Both fields should be highlighted or marked as invalid (if applicable)

**Success Criteria:**
- Both validation errors are displayed
- Form submission is prevented
- User receives clear feedback about required fields

---

### 4. Input Validation Scenarios

#### 4.1 Username Field with Special Characters
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin<script>" or "Admin@#$%" in the username field
4. Click on the Password input field
5. Type "admin123" in the password field
6. Click the "Sign In" button

**Expected Results:**
- Special characters are accepted in the input field (or sanitized)
- Form submission is attempted or prevented with validation message
- If submitted, an authentication error is displayed (not a valid username)
- Page remains secure without script injection vulnerabilities
- No JavaScript errors in the browser console

**Success Criteria:**
- No security vulnerabilities (XSS prevention)
- Form handles special characters safely
- Appropriate error message is displayed

---

#### 4.2 Password Field with Special Characters
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Click on the Password input field
5. Type "admin@#$%^&*()" in the password field
6. Click the "Sign In" button

**Expected Results:**
- Special characters are accepted in the password field
- Password is masked/hidden (dots or asterisks displayed)
- Form submission is attempted
- Authentication error is displayed (invalid credentials)
- No JavaScript errors in the browser console

**Success Criteria:**
- Password field masks input correctly
- Form handles special characters safely
- No security vulnerabilities

---

#### 4.3 Very Long Username Input
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type a 500-character string in the username field
4. Click on the Password input field
5. Type "admin123" in the password field
6. Click the "Sign In" button

**Expected Results:**
- Username field accepts or truncates the long input gracefully
- Form submission is attempted or prevented
- If submitted, authentication error is displayed
- No page crash or performance issues
- UI layout remains intact

**Success Criteria:**
- Form handles long input without crashing
- Page remains responsive
- Appropriate error handling

---

#### 4.4 Very Long Password Input
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Click on the Password input field
5. Type a 500-character string in the password field
6. Click the "Sign In" button

**Expected Results:**
- Password field accepts or truncates the long input
- Password is still masked
- Form submission is attempted or prevented
- If submitted, authentication error is displayed
- No page crash or performance issues

**Success Criteria:**
- Form handles long password input without crashing
- Password masking still works correctly
- Page remains responsive

---

### 5. UI/UX and Field Interaction Scenarios

#### 5.1 Tab Navigation Between Fields
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Press the Tab key
5. Verify focus moves to the Password field
6. Type "admin123" in the password field
7. Press Tab again to move to the Sign In button
8. Verify the Sign In button is focused

**Expected Results:**
- Focus properly moves from Username field to Password field when Tab is pressed
- Focus moves to the "Sign In" button when Tab is pressed again
- Tab navigation follows a logical order
- Visual focus indicator is displayed on each element

**Success Criteria:**
- Tab navigation works as expected
- Focus order is logical and accessible
- All interactive elements are reachable via keyboard

---

#### 5.2 Enter Key Submission from Username Field
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Press the Enter key

**Expected Results:**
- Focus moves to the Password field (or form submission is triggered)
- If form is submitted without password, a validation error is shown
- OR focus naturally moves to the next field (Password)

**Success Criteria:**
- Enter key behavior is logical and consistent
- User experience is smooth for keyboard navigation

---

#### 5.3 Enter Key Submission from Password Field
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Username input field
3. Type "Admin" in the username field
4. Click on the Password input field
5. Type "admin123" in the password field
6. Press the Enter key

**Expected Results:**
- The form is submitted (same as clicking the Sign In button)
- User is redirected to the dashboard (if credentials are valid)
- Or an error message is displayed (if credentials are invalid)

**Success Criteria:**
- Enter key from the password field submits the form
- Form submission works consistently
- User experience is efficient for keyboard users

---

#### 5.4 Password Visibility Toggle (if available)
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Click on the Password input field
3. Type "admin123" in the password field
4. Look for a show/hide password button or icon
5. If available, click on it to toggle password visibility
6. Verify the password visibility changes

**Expected Results:**
- If a show/hide password toggle is available, clicking it reveals or masks the password
- Password characters are visible when toggled to show
- Password is masked when toggled back to hide
- The toggle button/icon is clearly visible and labeled

**Success Criteria:**
- Password visibility toggle works correctly (if implemented)
- User can view their password if needed
- Toggle is accessible and user-friendly

---

### 6. Form Reset and Clear Scenarios

#### 6.1 Clear Username Field and Re-enter
**Seed:** Login form with "Admin" already entered in the username field

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "Admin" in the username field
3. Triple-click the username field to select all text
4. Delete the text (Backspace or Delete key)
5. Verify the field is empty
6. Type "Admin" again
7. Verify the username is re-entered correctly

**Expected Results:**
- Username field can be cleared completely
- Field accepts new input after clearing
- No residual data from previous entry
- Input appears correctly in the field

**Success Criteria:**
- Field can be cleared and re-entered
- No ghost data or caching issues

---

#### 6.2 Clear Password Field and Re-enter
**Seed:** Login form with password already entered

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "admin123" in the password field (appears as masked)
3. Triple-click the password field to select all text
4. Delete the text
5. Verify the field is empty
6. Type "admin123" again
7. Verify the password is re-entered correctly

**Expected Results:**
- Password field can be cleared completely
- Field accepts new input after clearing
- Password masking still works after clearing and re-entering
- No residual data from previous entry

**Success Criteria:**
- Field can be cleared and re-entered
- Password masking works consistently

---

### 7. Browser and Session Scenarios

#### 7.1 Page Refresh After Entering Credentials
**Seed:** Login form with valid credentials entered but not submitted

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "Admin" in the username field
3. Enter "admin123" in the password field
4. Refresh the page (F5 or Ctrl+R)
5. Observe the state of the form

**Expected Results:**
- The page refreshes and reloads the login form
- Username and password fields may be empty or retained (depending on implementation)
- Form is in a clean state ready for login
- No error messages are displayed from previous session

**Success Criteria:**
- Page refresh doesn't break the login form
- Form is functional after refresh

---

#### 7.2 Back Button After Failed Login
**Seed:** Failed login with error message displayed

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "InvalidUser" in the username field
3. Enter "admin123" in the password field
4. Click the Sign In button
5. Observe the error message
6. Click the browser's back button
7. Observe the result

**Expected Results:**
- An error message is displayed from the failed login attempt
- Clicking back button takes user to a previous page (or returns to login page)
- If navigated away, the login form should be clean if returning to login page
- Session state is handled correctly

**Success Criteria:**
- Browser back button works as expected
- No broken state or error after using back button

---

### 8. Error Recovery Scenarios

#### 8.1 Login Attempt After Failed Authentication
**Seed:** Login page with error message from previous failed attempt

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "InvalidUser" in the username field
3. Enter "wrongpass" in the password field
4. Click the Sign In button
5. Observe the error message
6. Clear both fields
7. Enter "Admin" in the username field
8. Enter "admin123" in the password field
9. Click the Sign In button

**Expected Results:**
- First login attempt fails with an error message
- Error message is cleared or hidden when user re-enters credentials
- Second login attempt with valid credentials succeeds
- User is redirected to the dashboard
- Session is established correctly

**Success Criteria:**
- Form recovers properly from failed attempt
- Second login succeeds without issues
- Error state is cleared appropriately

---

#### 8.2 Rapid Successive Login Attempts
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "Admin" in the username field
3. Enter "admin123" in the password field
4. Click the Sign In button
5. Immediately click the Sign In button again (before page redirect)
6. Observe the behavior

**Expected Results:**
- First form submission is processed
- Second click is ignored or prevented (form submission is disabled)
- No duplicate login attempts are sent to the server
- User is redirected once to the dashboard
- No JavaScript errors or form state issues

**Success Criteria:**
- Form prevents double submissions
- Single redirect occurs
- No duplicate authentication requests

---

### 9. Browser Compatibility and Accessibility Scenarios

#### 9.1 Form Accessibility with Screen Reader
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enable a screen reader (NVDA, JAWS, or browser accessibility inspector)
3. Navigate through the login form elements using keyboard
4. Verify that form labels are announced
5. Verify that error messages are announced
6. Verify that the Sign In button is announced as a button

**Expected Results:**
- All form labels are properly associated with input fields
- Error messages are announced when present
- Form fields are properly labeled for accessibility
- Button text is clear and descriptive
- Focus order is logical and announced correctly

**Success Criteria:**
- Form is accessible to screen reader users
- ARIA labels and roles are implemented correctly
- Keyboard navigation works as expected

---

#### 9.2 Form with High Contrast Mode
**Seed:** Blank/Fresh login page state with high contrast mode enabled

**Steps:**
1. Enable high contrast mode on the system (Windows: Settings > Ease of Access > High Contrast)
2. Navigate to the OrangeHRM login page
3. Verify the login form is visible and readable
4. Enter credentials and attempt to login
5. Verify all elements remain visible and distinguishable

**Expected Results:**
- Login form is readable in high contrast mode
- Text is clearly visible and has sufficient contrast
- Buttons and interactive elements are distinguishable
- All content is visible and not cut off
- Form functionality remains intact

**Success Criteria:**
- Form is fully accessible in high contrast mode
- No visual elements are hidden or hard to read

---

### 10. Security Scenarios

#### 10.1 Session Timeout (if applicable)
**Seed:** User logged in successfully

**Steps:**
1. Log in with valid credentials ("Admin" / "admin123")
2. Verify successful login to dashboard
3. Wait for the configured session timeout period (if known)
4. Perform an action that requires authentication
5. Observe the behavior

**Expected Results:**
- User is logged out after the timeout period
- User is redirected to the login page
- A session timeout message may be displayed
- User must log in again to access protected pages

**Success Criteria:**
- Session timeout is enforced
- User is redirected to login appropriately
- No sensitive data is exposed

---

#### 10.2 Credentials Not Displayed in URL
**Seed:** Login form with credentials entered and submitted

**Steps:**
1. Navigate to the OrangeHRM login page
2. Enter "Admin" in the username field
3. Enter "admin123" in the password field
4. Click the Sign In button
5. Check the browser's address bar and URL
6. Check the browser's history for the login URL
7. Verify no credentials appear in the URL

**Expected Results:**
- URL does not contain username or password parameters
- Login request is sent via POST method (not visible in URL)
- Browser history shows only the base login URL without credentials
- Network requests show POST method for login (secure transmission)

**Success Criteria:**
- Credentials are not exposed in the URL
- POST method is used for secure transmission
- No credentials appear in browser history

---

### 11. Data Persistence Scenarios (if Remember Me is available)

#### 11.1 Remember Me Checkbox - Login and Verify Persistence
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Check if a "Remember me" or "Keep me logged in" checkbox is available
3. If available:
   - Enter "Admin" in the username field
   - Enter "admin123" in the password field
   - Check the "Remember me" checkbox
   - Click the Sign In button
4. Verify successful login
5. Log out (if logout is immediately available)
6. Return to the login page
7. Verify if credentials are pre-filled

**Expected Results:**
- If "Remember me" checkbox is available and enabled:
  - User is logged in successfully
  - Upon returning to the login page after logout, username may be pre-filled
  - OR the user remains logged in without re-entering credentials
- If not available, this scenario is skipped

**Success Criteria:**
- Remember me functionality works as intended (if implemented)
- User data is handled securely
- Privacy is maintained

---

### 12. Localization and Language Scenarios (if applicable)

#### 12.1 Login Form in Default Language
**Seed:** Blank/Fresh login page state

**Steps:**
1. Navigate to the OrangeHRM login page
2. Verify the language of the login form
3. Check all labels, buttons, and error messages
4. Verify the language is correct and consistent

**Expected Results:**
- All form elements are displayed in the default language (likely English)
- All text is properly localized
- No broken or missing translations
- Form is fully functional

**Success Criteria:**
- Login form is properly localized
- All text is visible and correct

---

## Test Execution Notes

- All scenarios assume a fresh browser session with no prior login state
- Clear browser cache and cookies between test scenarios if testing in sequence
- Test with the provided credentials: Username: `Admin`, Password: `admin123`
- Document any deviations from expected results
- Take screenshots or videos of failures for bug reporting
- Test across different browsers if compatibility is a concern
- Test on different screen sizes and devices for responsive design verification

## Defect Reporting Template

For any failures, document:
- **Test Scenario**: Which scenario failed
- **Steps Taken**: Exact steps that led to the failure
- **Expected Result**: What should have happened
- **Actual Result**: What actually happened
- **Screenshots/Logs**: Visual evidence of the issue
- **Browser/OS**: Details of the testing environment
- **Severity**: Critical, High, Medium, or Low
