# LoyiCard Registration Page - Comprehensive Test Plan

## Application Overview

The LoyiCard Registration page is a user account creation interface designed to collect essential user information and establish new user accounts. The page includes:

- **Form Fields**: First Name, Last Name, Email, Password, Phone, and Company Name (optional)
- **Social Integration**: Google Sign-Up option as an alternative registration method
- **Compliance**: Mandatory agreement to Terms and Conditions and Privacy Policy
- **Security**: reCAPTCHA protection against bot registrations
- **Language Support**: Multi-language interface (EN visible)
- **Branding**: LoyiCard logo and tagline "LOYALTY & MOBILE ENGAGEMENT"

The page serves as the primary entry point for new users to create their LoyiCard accounts and access the loyalty and mobile engagement platform.

---

## Test Scenarios

### 1. Successful Registration with Valid Data

**Assumptions:**
- Fresh registration page state
- User has not previously registered with the provided email
- reCAPTCHA verification passes
- No system errors or backend failures

#### 1.1 Complete Registration Flow with All Fields

**Steps:**
1. Open the registration page at https://sandbox.loyicard.com/en/register
2. Verify the page title displays "Create your LoyiCard Account"
3. Click on the "First Name*" input field
4. Type "John"
5. Click on the "Last Name*" input field
6. Type "Doe"
7. Click on the "Email*" input field
8. Type a valid email address (e.g., "john.doe.test@example.com")
9. Click on the "Password*" input field
10. Type a secure password (minimum 8 characters with uppercase, lowercase, and numbers: "Secure123")
11. Click on the "Phone*" input field
12. Type a valid phone number (e.g., "+1-234-567-8900")
13. Click on the "Company Name" input field
14. Type "Acme Corporation"
15. Scroll down to view the checkbox and Register button
16. Locate the checkbox labeled "I agree to the Terms and Conditions and Privacy Policy"
17. Click the checkbox to enable it (verify checkmark appears)
18. Wait for reCAPTCHA verification to complete (usually automatic for bots, may require manual verification in production)
19. Click the "Register" button
20. Wait for form submission to process

**Expected Results:**
- All input fields accept the entered data without immediate validation errors
- First Name field displays "John"
- Last Name field displays "Doe"
- Email field displays the valid email address
- Password field masks the input (shows asterisks or dots)
- Phone field displays the phone number
- Company Name field displays "Acme Corporation"
- Terms and Conditions checkbox becomes checked with visual indicator
- Register button is clickable and not disabled
- Form submission completes without error messages
- User receives confirmation of successful registration (success page, confirmation message, or redirect)
- User is either logged in automatically or directed to login page

---

### 2. Registration with Mandatory Fields Only (Company Name Omitted)

**Assumptions:**
- Fresh registration page state
- Company Name field is optional (not marked as required with asterisk)
- reCAPTCHA verification passes

#### 2.1 Register Without Company Name

**Steps:**
1. Open the registration page
2. Click on the "First Name*" input field
3. Type "Jane"
4. Click on the "Last Name*" input field
5. Type "Smith"
6. Click on the "Email*" input field
7. Type "jane.smith.test@example.com"
8. Click on the "Password*" input field
9. Type "SecurePass456"
10. Click on the "Phone*" input field
11. Type "+44-789-123-4567"
12. Leave the "Company Name" field empty
13. Scroll down and click the Terms and Conditions checkbox
14. Click the "Register" button

**Expected Results:**
- Registration proceeds successfully without Company Name
- Form accepts submission with only mandatory fields filled
- User receives successful registration confirmation
- No validation error appears for the empty Company Name field

---

### 3. Form Validation and Error Handling

**Assumptions:**
- Fresh registration page state
- Form includes client-side and/or server-side validation

#### 3.1 Submit Form with Empty Required Fields

**Steps:**
1. Open the registration page
2. Do not fill any form fields
3. Click the "Register" button without checking the Terms checkbox

**Expected Results:**
- Form does not submit
- Error messages appear below empty required fields indicating "Field is required" or similar
- Error highlight/border appears around empty fields (visual indicator like red border)
- Register button remains clickable
- User remains on the registration page

#### 3.2 Submit with Missing First Name

**Steps:**
1. Open the registration page
2. Leave the "First Name*" field empty
3. Fill "Last Name*" with "TestUser"
4. Fill "Email*" with "test@example.com"
5. Fill "Password*" with "Secure123"
6. Fill "Phone*" with "+1-555-1234"
7. Click Terms checkbox
8. Click "Register" button

**Expected Results:**
- Form does not submit
- Error message displays under First Name field: "First Name is required" or equivalent
- Form remains on current page
- User can correct and resubmit

#### 3.3 Submit with Invalid Email Format

**Steps:**
1. Open the registration page
2. Fill "First Name*" with "Alex"
3. Fill "Last Name*" with "Johnson"
4. Click on "Email*" field
5. Type "invalidemail" (without @ symbol)
6. Fill "Password*" with "Secure123"
7. Fill "Phone*" with "+1-555-5678"
8. Click Terms checkbox
9. Click "Register" button

**Expected Results:**
- Form does not submit
- Error message displays: "Please enter a valid email address" or "Invalid email format"
- Email field shows visual error indicator
- Form remains editable for correction

#### 3.4 Submit with Weak Password

**Steps:**
1. Open the registration page
2. Fill "First Name*" with "Bob"
3. Fill "Last Name*" with "Wilson"
4. Fill "Email*" with "bob.wilson@example.com"
5. Click on "Password*" field
6. Type "123" (weak password - too short)
7. Fill "Phone*" with "+1-555-9999"
8. Click Terms checkbox
9. Click "Register" button

**Expected Results:**
- Form validation triggers for password strength
- Error message displays indicating password requirements (minimum length, character types needed)
- Password field shows error state
- Form does not submit
- User can enter a stronger password

#### 3.5 Submit Without Accepting Terms and Conditions

**Steps:**
1. Open the registration page
2. Fill all required fields with valid data:
   - First Name: "Sarah"
   - Last Name: "Connor"
   - Email: "sarah.connor@example.com"
   - Password: "SecurePass789"
   - Phone: "+1-555-7777"
3. Do NOT click the Terms and Conditions checkbox
4. Click the "Register" button

**Expected Results:**
- Form does not submit
- Error message appears: "You must agree to the Terms and Conditions and Privacy Policy"
- Checkbox area shows visual error indicator (highlight or error message)
- Register button remains non-functional until checkbox is checked

#### 3.6 Submit with Already Registered Email

**Steps:**
1. Open the registration page
2. Fill all required fields with valid data
3. Use an email that has already been registered (if available in test environment: "existing@example.com")
4. Click Terms checkbox
5. Click "Register" button

**Expected Results:**
- Form submission is rejected
- Server returns error message: "Email already registered" or "This email is already in use"
- Email field shows error state with message
- Form remains on page and user data is preserved for correction
- User is prompted to use a different email or login instead

#### 3.7 Phone Number Validation

**Steps:**
1. Open the registration page
2. Fill required fields:
   - First Name: "Michael"
   - Last Name: "Brown"
   - Email: "michael.brown@example.com"
   - Password: "StrongPass123"
3. Click on "Phone*" field
4. Type "invalid-phone" (letters instead of numbers)
5. Click Terms checkbox
6. Click "Register" button

**Expected Results:**
- Form validation rejects invalid phone format
- Error message displays: "Please enter a valid phone number" or "Phone must contain only numbers and allowed symbols"
- Phone field shows error indication
- Form does not submit

---

### 4. Form Field Behavior and Interactions

**Assumptions:**
- Fresh registration page state
- JavaScript is enabled and functioning

#### 4.1 Field Focus and Blur Behavior

**Steps:**
1. Open the registration page
2. Click on the "First Name*" field (focus)
3. Verify field is highlighted/active
4. Type "TestUser"
5. Click on another field to trigger blur
6. Verify previously entered text is retained
7. Return focus to First Name field
8. Verify the text "TestUser" is still present

**Expected Results:**
- Field shows focus state (border highlight, cursor visible)
- Text is preserved when moving between fields
- No automatic clearing of fields
- Focus states are visually distinct

#### 4.2 Password Field Masking

**Steps:**
1. Open the registration page
2. Click on the "Password*" field
3. Type "MyPassword123"
4. Observe the input as you type

**Expected Results:**
- Password characters are masked/hidden (shown as dots or asterisks)
- Individual characters are not visible
- Password length is visible by counting masked characters
- Text input is functional despite masking

#### 4.3 Text Trimming and Whitespace Handling

**Steps:**
1. Open the registration page
2. Click on the "First Name*" field
3. Type "  John  " (with leading and trailing spaces)
4. Click on another field
5. Click back on First Name field
6. Verify the content

**Expected Results:**
- Form either trims whitespace automatically or preserves it
- If trimmed: displays "John"
- If preserved: displays with spaces (varies by implementation)
- Submission works correctly regardless

#### 4.4 Maximum Length Validation

**Steps:**
1. Open the registration page
2. Click on the "First Name*" field
3. Attempt to type an extremely long string (100+ characters)
4. Observe if input is restricted

**Expected Results:**
- Either input is capped at maximum length (if enforced client-side)
- Or very long names are accepted (no apparent character limit)
- Form submission succeeds with reasonable limits

---

### 5. Google Sign-Up Integration

**Assumptions:**
- Google Sign-Up button is functional
- User has a Google account or can authenticate

#### 5.1 Google Sign-Up Button Visibility

**Steps:**
1. Open the registration page
2. Verify the "Sign Up using Google" button is visible above the form
3. Verify the button contains a Google logo
4. Verify button text reads "Sign Up using Google"

**Expected Results:**
- Google Sign-Up button is prominently displayed
- Google branding/logo is visible
- Button is clickable and interactive
- Button appears before the "or" separator text

#### 5.2 Google Sign-Up Initiation

**Steps:**
1. Open the registration page
2. Click the "Sign Up using Google" button

**Expected Results:**
- User is redirected to Google authentication page (if not logged in)
- OAuth flow is initiated
- Browser address bar shows Google domain or OAuth provider
- User can authenticate with their Google credentials

---

### 6. Terms and Conditions / Privacy Policy Links

**Assumptions:**
- Links are functional
- Links should open in new tabs/windows or overlay

#### 6.1 Terms and Conditions Link

**Steps:**
1. Open the registration page
2. Locate the link "Terms and Conditions" in the checkbox area
3. Right-click on "Terms and Conditions" link
4. Select "Open link in new tab" or note the URL
5. Verify the link destination is correct

**Expected Results:**
- Link URL points to: https://app.loyicard.com/legal/terms?nonav=1
- Link is clickable and functional
- Link opens the Terms and Conditions page
- Link can be opened in new tab without affecting registration form

#### 6.2 Privacy Policy Link

**Steps:**
1. Open the registration page
2. Locate the link "Privacy Policy" in the checkbox area
3. Right-click on "Privacy Policy" link
4. Select "Open link in new tab" or note the URL
5. Verify the link destination

**Expected Results:**
- Link URL points to: https://app.loyicard.com/legal/privacy?nonav=1
- Link is clickable and functional
- Link opens the Privacy Policy page
- Opening link does not interfere with form data

---

### 7. reCAPTCHA Functionality

**Assumptions:**
- reCAPTCHA widget is present and active
- reCAPTCHA verification is required for form submission

#### 7.1 reCAPTCHA Widget Presence

**Steps:**
1. Open the registration page
2. Scroll down to view the form
3. Verify reCAPTCHA widget is displayed
4. Verify reCAPTCHA contains branding information

**Expected Results:**
- reCAPTCHA widget appears in the form
- Widget displays "protected by reCAPTCHA" text
- reCAPTCHA branding and logo are visible
- Widget shows Privacy and Terms links for reCAPTCHA

#### 7.2 Form Submission Without reCAPTCHA Verification

**Steps:**
1. Open the registration page
2. Fill all form fields with valid data
3. Check Terms checkbox
4. Do NOT interact with or verify reCAPTCHA
5. Click "Register" button immediately

**Expected Results:**
- Form does not submit
- reCAPTCHA validation fails
- User sees reCAPTCHA error message or prompt to complete verification
- Form remains on page with data preserved

---

### 8. Language and Localization

**Assumptions:**
- Page supports multiple languages
- Language selector is available

#### 8.1 Verify English Language Display

**Steps:**
1. Open the registration page with URL: https://sandbox.loyicard.com/en/register
2. Verify all page elements display in English:
   - Page title: "Create your LoyiCard Account"
   - Button label: "Sign Up using Google"
   - Placeholder/label: "First Name*"
   - Button label: "Register"
   - Checkbox text: "I agree to the Terms and Conditions and Privacy Policy"

**Expected Results:**
- All interface elements display in English
- No mixed language or untranslated text
- Language is consistent across all fields and buttons

#### 8.2 Language Selector Functionality (if available)

**Steps:**
1. Open the registration page
2. Locate the "EN" language selector button in header
3. Click the language selector button
4. Observe language options available
5. Note if other languages are supported

**Expected Results:**
- Language selector is accessible
- Shows available language options (if multiple)
- Allows switching to other languages (if supported)
- Page updates to selected language

---

### 9. Responsive Design and Browser Compatibility

**Assumptions:**
- Page is tested across different screen sizes
- Page should be responsive

#### 9.1 Form Layout on Desktop

**Steps:**
1. Open registration page on desktop/large screen (1920x1080)
2. Verify all form fields are visible
3. Verify layout is single-column or multi-column organized
4. Verify button is easily accessible
5. Verify no horizontal scrolling is needed

**Expected Results:**
- All form fields display clearly
- Layout is well-organized
- Form is fully visible without excessive scrolling
- No layout breaks or overlapping elements

#### 9.2 Form Layout on Mobile

**Steps:**
1. Open registration page on mobile device or responsive view (375x667)
2. Verify all form fields are visible and readable
3. Verify form fields stack vertically
4. Verify buttons are large enough to tap (touch-friendly)
5. Verify keyboard doesn't cover form fields

**Expected Results:**
- Form adapts to mobile screen size
- All fields remain accessible
- Text is readable without zooming
- Touch targets are appropriately sized (minimum 44x44px)
- Form submission is possible without horizontal scrolling

---

### 10. Edge Cases and Boundary Testing

**Assumptions:**
- Form has minimum and maximum limits
- Form handles special characters appropriately

#### 10.1 Special Characters in Name Fields

**Steps:**
1. Open the registration page
2. Fill "First Name*" with "Jean-Marie"
3. Fill "Last Name*" with "O'Connor"
4. Fill other required fields with valid data
5. Click Terms checkbox
6. Click "Register" button

**Expected Results:**
- Form accepts names with hyphens and apostrophes
- Special characters are preserved in submission
- Registration completes successfully
- Names display correctly in user profile

#### 10.2 International Phone Numbers

**Steps:**
1. Open the registration page
2. Fill all fields with valid data
3. Fill "Phone*" with international format: "+33-1-23-45-67-89" (France)
4. Click Terms checkbox
5. Click "Register" button

**Expected Results:**
- Form accepts international phone number format
- Phone number with country code is valid
- Registration proceeds successfully
- Phone number is stored correctly

#### 10.3 Email with Plus Addressing

**Steps:**
1. Open the registration page
2. Fill all required fields
3. Use email with plus addressing: "user+test@example.com"
4. Click Terms checkbox
5. Click "Register" button

**Expected Results:**
- Form accepts email with plus addressing (+)
- Email is recognized as valid format
- Registration completes successfully
- Plus-addressed email is functional for login

#### 10.4 Minimum Password Length

**Steps:**
1. Open the registration page
2. Fill all fields
3. In Password field, type minimum valid password (e.g., "Pass123" - 7 characters if minimum is 7)
4. Click Terms checkbox
5. Click "Register" button

**Expected Results:**
- Minimum length password is accepted (if 7+ chars)
- Registration proceeds
- If minimum is 8+, password is rejected with error message

#### 10.5 Maximum Name Length

**Steps:**
1. Open the registration page
2. Fill "First Name*" with a 50-character name: "VeryLongFirstNameThatExceedsNormalExpectations12345"
3. Fill other required fields
4. Click Terms checkbox
5. Click "Register" button

**Expected Results:**
- Form handles long names appropriately
- Either accepts and stores the full name
- Or enforces maximum length with error message
- Behavior is consistent and documented

---

### 11. Session and State Management

**Assumptions:**
- Form state persists appropriately during interaction
- Session handling works correctly

#### 11.1 Form Data Persistence During Page Reload

**Steps:**
1. Open the registration page
2. Fill several form fields:
   - First Name: "Test"
   - Last Name: "User"
   - Email: "test@example.com"
3. Refresh the page (F5 or Ctrl+R)
4. Verify if form data is retained

**Expected Results:**
- Form either retains data after refresh (improved UX) or
- Form clears and resets (standard behavior)
- Page functions normally after reload
- No errors or broken form

#### 11.2 Form Data After Navigation Back

**Steps:**
1. Open the registration page
2. Fill in form data for several fields
3. Click on a link (e.g., LoyiCard logo)
4. Navigate to a different page
5. Use browser back button to return to registration
6. Verify form state

**Expected Results:**
- Form either retains previously entered data or
- Form resets to blank state
- Form is functional and ready for new entry
- No data loss issues or errors

---

### 12. Accessibility Testing

**Assumptions:**
- Page follows WCAG accessibility guidelines
- Screen readers can access form elements

#### 12.1 Keyboard Navigation

**Steps:**
1. Open the registration page
2. Press Tab key repeatedly to navigate through form fields
3. Navigate to each field in sequence:
   - First Name → Last Name → Email → Password → Phone → Company Name → Checkbox → Register button
4. Press Shift+Tab to navigate backwards
5. At each field, press Enter or Space as appropriate

**Expected Results:**
- All interactive elements are reachable via keyboard
- Tab order follows logical left-to-right, top-to-bottom flow
- Focus indicators are visible (outline, highlight)
- Can interact with fields using keyboard only
- Register button can be activated with Enter key

#### 12.2 Form Labels and ARIA Attributes

**Steps:**
1. Open the registration page
2. Inspect form fields using browser developer tools
3. Check if each input field has:
   - Associated label element
   - ARIA-label attribute
   - Placeholder text
4. Verify error messages have appropriate roles

**Expected Results:**
- All form fields have accessible labels
- Labels are properly associated (via for/id attributes)
- ARIA attributes are present for screen readers
- Error messages are announced to screen readers
- Required field indicators are accessible

---

### 13. Post-Registration Verification

**Assumptions:**
- Successful registration leads to confirmation state
- User account is created in backend

#### 13.1 Success Message Display

**Steps:**
1. Complete successful registration with all valid data
2. Observe the page after form submission
3. Wait for any redirects or page updates to complete

**Expected Results:**
- Success message displays: "Registration successful" or similar
- Page may redirect to login page with message
- Page may redirect to dashboard if auto-logged in
- Clear indication that registration was successful
- Possible next steps (e.g., "Check email for verification")

#### 13.2 Email Verification (if applicable)

**Steps:**
1. Complete successful registration with test email
2. Check email inbox for verification message
3. Look for verification link or code
4. Click or use verification link/code

**Expected Results:**
- Verification email is sent to registered email address
- Email contains verification link or code
- Email is from official LoyiCard domain
- Verification link is functional
- Account is activated after verification

#### 13.3 User Can Login After Registration

**Steps:**
1. Complete successful registration with:
   - Email: "newuser@example.com"
   - Password: "SecurePass123"
2. Navigate to login page
3. Enter registered email: "newuser@example.com"
4. Enter password: "SecurePass123"
5. Click "Login" button

**Expected Results:**
- Login succeeds with registered credentials
- User is authenticated and logged in
- User can access dashboard or account area
- Account is fully functional

---

## Test Execution Notes

### Prerequisites
- Test environment URL: https://sandbox.loyicard.com/en/register
- Test data: Use unique email addresses for each test run (recommend format: firstname.lastname.timestamp@example.com)
- Browser: Chrome, Firefox, Safari, Edge (latest versions)
- JavaScript: Enabled
- Cookies: Enabled
- Network: Active internet connection required

### Browser Support
Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers: Chrome Mobile, Safari iOS

### Test Data Management
- Use unique emails for each successful registration test
- Document valid/invalid test data scenarios
- Maintain list of registered test accounts for reference
- Clear test accounts periodically if database cleanup is available

### Known Limitations
- reCAPTCHA verification may behave differently in automated vs. manual testing
- Google Sign-Up requires valid Google account access
- Email verification steps depend on email service functionality
- Some validation rules may change based on backend configuration

---

## Success Criteria Summary

✅ **Must Pass:**
- All required form fields accept and validate input correctly
- Form validation prevents submission with incomplete/invalid data
- Terms and Conditions checkbox must be checked to submit
- reCAPTCHA widget is present and enforces verification
- Successful registration with valid data completes without errors
- User can log in with newly registered credentials

✅ **Should Pass:**
- Form provides clear error messages for validation failures
- Keyboard navigation is fully functional
- Responsive design works on mobile and desktop
- Links to Terms and Privacy Policy are functional
- Form data persists during reasonable interactions

✅ **Nice to Have:**
- Form retains data during page reload
- Auto-login after successful registration
- Email verification workflow works smoothly
- Accessibility features are comprehensive
- Google Sign-Up integration functions seamlessly

