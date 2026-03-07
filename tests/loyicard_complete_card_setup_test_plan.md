# LoyiCard - Complete Card Setup Test Plan

## Application Overview

This test plan covers the complete card creation and configuration workflow in LoyiCard, including:

- **Card Creation**: Creating a new loyalty card with basic information
- **Card Details**: Setting up card description, catalog type, and organization
- **Expiry Configuration**: Setting expiration date using date picker
- **Advanced Options**: Configuring card numbering, QR code type, and language settings
- **Data Validation**: Verifying all changes are saved with success messages

## Test Scenarios

### 1. Complete Card Setup - Happy Path

**Objective**: Verify that a user can successfully create and configure a complete loyalty card with all details

**Seed**: Fresh login with valid credentials

#### 1.1 Login to LoyiCard
**Steps:**
1. Navigate to https://sandbox.loyicard.com/en/login
2. Click on "Email or Username" textbox
3. Enter email: devnerdqa1@outlook.com
4. Click on "Password" textbox
5. Enter password: Usa@12345
6. Click "Login" button

**Expected Results:**
- User is authenticated successfully
- Dashboard or My Cards page is displayed
- No error messages appear
- Session is established

---

### 2. Navigate to Card Creation

**Objective**: Verify user can access the new card creation form

**Seed**: Logged in to LoyiCard dashboard

#### 2.1 Access New Card Form
**Steps:**
1. Click on "My Cards" link in sidebar/navigation
2. Wait for My Cards page to load
3. Click on "New Card" button

**Expected Results:**
- My Cards page displays list of existing cards
- "New Card" button is visible and clickable
- Card creation form opens with empty fields
- Form shows required fields marked with asterisk (*)

---

### 3. Fill Card Basic Information

**Objective**: Verify card name and catalog selection work correctly

**Seed**: New Card form is open

#### 3.1 Enter Card Name
**Steps:**
1. Click on "Card Name* Type Language" textbox
2. Enter text: "Test card 20-11"
3. Verify text appears in field

**Expected Results:**
- Card Name field accepts input
- Text "Test card 20-11" is displayed in the field
- Field validates the entry

#### 3.2 Select Card Catalog
**Steps:**
1. Click on card catalog dropdown (id: card_catalog_id)
2. Select option "3"
3. Verify selection is displayed

**Expected Results:**
- Dropdown opens and shows catalog options
- Option "3" is successfully selected
- Dropdown reflects the selection

#### 3.3 Save Basic Information
**Steps:**
1. Click "Save" button
2. Wait for form processing
3. Observe page state

**Expected Results:**
- Save button processes without errors
- No validation errors appear
- Form remains on same page or redirects appropriately
- Card creation step is recorded in backend

---

### 4. Add Card Description and Organization

**Objective**: Verify card description and organization fields can be populated

**Seed**: Card basic info is saved

#### 4.1 Fill Card Description
**Steps:**
1. Click on card description field (id: card__description)
2. Enter text: "Food Point Test"
3. Verify text appears in field

**Expected Results:**
- Description field is accessible and editable
- Text "Food Point Test" is entered successfully
- Field accepts the input without errors

#### 4.2 Fill Organization Name
**Steps:**
1. Click on organization field (id: card__organization)
2. Enter text: "Long Range LLC"
3. Verify text appears in field

**Expected Results:**
- Organization field is accessible and editable
- Text "Long Range LLC" is entered successfully
- Field maintains the input

#### 4.3 Save Card Details
**Steps:**
1. Click "Save" button
2. Wait for processing
3. Verify "Card Updated." success message appears
4. Click on success message to dismiss

**Expected Results:**
- Save operation completes successfully
- "Card Updated." toast notification appears
- Message can be clicked to dismiss
- No error messages display

---

### 5. Configure Card Expiry Date

**Objective**: Verify expiry date settings with fixed date option

**Seed**: Card details are saved

#### 5.1 Navigate to Expiry Tab
**Steps:**
1. Click on "Expiry" link/tab
2. Wait for Expiry section to load
3. Observe available expiry options

**Expected Results:**
- Expiry tab/section opens
- Expiry configuration options are visible
- Multiple expiry type options are available (Fixed date, Never expire, etc.)

#### 5.2 Select Fixed Date Expiry
**Steps:**
1. Click on "Fixed date" option
2. Verify option is selected (should show selected state)

**Expected Results:**
- "Fixed date" option is selectable
- Option becomes highlighted/selected
- Related date picker fields become visible

#### 5.3 Set Expiry Date
**Steps:**
1. Click on date textbox in expiry section (within #expiry)
2. Click on calendar date "November 30" in date picker
3. Verify date is selected

**Expected Results:**
- Date picker opens showing calendar
- Date "November 30" is clickable
- Selected date is populated in the date field
- Date format is correct

#### 5.4 Save Expiry Settings
**Steps:**
1. Click "Save" button
2. Wait for processing
3. Verify "Card Updated." success message appears
4. Click on success message to dismiss

**Expected Results:**
- Expiry settings are saved successfully
- "Card Updated." confirmation message displays
- No error messages appear
- Date persists in the field

---

### 6. Configure Card Number Options

**Objective**: Verify advanced card numbering and QR code configuration

**Seed**: Expiry date is configured

#### 6.1 Navigate to Options Tab
**Steps:**
1. Click on "Options" link/tab
2. Wait for Options section to load
3. Observe available configuration options

**Expected Results:**
- Options tab/section opens
- Card numbering options are visible
- QR code and language settings are available

#### 6.2 Configure Card Number Prefix
**Steps:**
1. Click on card number prefix field (id: card_number__prefix)
2. Clear any existing content
3. Enter text: "Test20-11"
4. Verify text appears in field

**Expected Results:**
- Prefix field is editable
- Text "Test20-11" is entered successfully
- Field accepts alphanumeric characters

#### 6.3 Configure Card Number Suffix
**Steps:**
1. Click on card number suffix field (id: card_number__suffix)
2. Clear any existing content by clicking and clearing
3. Enter text: "0000"
4. Verify text appears in field

**Expected Results:**
- Suffix field is editable
- Previous content is cleared
- Text "0000" is entered successfully
- Field maintains numeric format

#### 6.4 Set Seed Padding
**Steps:**
1. Click on seed padding dropdown (id: card_number__seedpadding)
2. Select option "0"
3. Verify selection is displayed

**Expected Results:**
- Dropdown opens and shows padding options
- Option "0" is successfully selected
- Dropdown reflects the selection

#### 6.5 Configure QR Code Type
**Steps:**
1. Click on QR type dropdown (id: card__qr_type)
2. Select option "3"
3. Verify selection is displayed

**Expected Results:**
- QR type dropdown opens
- Option "3" is available and clickable
- Selection is confirmed in dropdown

---

### 7. Configure Language Settings

**Objective**: Verify language selection for card

**Seed**: Card number options are configured

#### 7.1 Open Language Selection
**Steps:**
1. Click on language field/dropdown (contains "Spanish (Spain)")
2. Observe available options
3. Click on search field (role: searchbox)
4. Enter text: "En"
5. Verify filtered options appear

**Expected Results:**
- Language dropdown/selector opens
- Search field becomes active
- Search filters results as user types
- Options containing "En" are displayed

#### 7.2 Select English (Australia)
**Steps:**
1. Click on option "English (Australia)"
2. Verify selection is confirmed

**Expected Results:**
- "English (Australia)" option is clickable
- Option is selected successfully
- Dropdown closes and shows new selection
- Card language is updated

#### 7.3 Save Options Configuration
**Steps:**
1. Click "Save" button
2. Wait for processing
3. Verify "Card Updated." success message appears
4. Click on success message to dismiss

**Expected Results:**
- All options are saved successfully
- "Card Updated." confirmation message displays
- No validation or error messages appear
- Configuration is persisted

---

### 8. Verify Complete Card Setup

**Objective**: Verify all settings were applied correctly

**Seed**: All configurations are saved

#### 8.1 Verify Card Creation
**Steps:**
1. Navigate to My Cards page
2. Look for "Test card 20-11" in the cards list
3. Click on the card to view details
4. Verify all configured details are present:
   - Card Name: "Test card 20-11"
   - Description: "Food Point Test"
   - Organization: "Long Range LLC"
   - Catalog: Type 3
   - Expiry: Fixed date - November 30
   - Prefix: "Test20-11"
   - Suffix: "0000"
   - Language: English (Australia)

**Expected Results:**
- Card appears in My Cards list
- All saved values are displayed correctly
- Card status shows as Published or active
- No data loss from previous saves

---

## Negative Test Scenarios

### 9. Invalid Card Name

**Objective**: Verify validation for card name field

**Seed**: New Card form is open

#### 9.1 Submit Empty Card Name
**Steps:**
1. Leave "Card Name" field empty
2. Click "Save" button
3. Observe validation message

**Expected Results:**
- Error message "Card Name is required" or similar displays
- Save operation is prevented
- User remains on form
- Can retry with valid data

#### 9.2 Card Name Too Long
**Steps:**
1. Enter card name exceeding system limit (e.g., 256+ characters)
2. Click "Save" button
3. Observe validation

**Expected Results:**
- Either field has character limit enforced
- Or error message displays if limit exceeded
- Data is not saved with invalid length

---

### 10. Invalid Date Selection

**Objective**: Verify date validation for expiry

**Seed**: Expiry tab is open

#### 10.1 Select Past Date
**Steps:**
1. Select "Fixed date" option
2. Attempt to select a past date (if allowed by calendar)
3. Click "Save" button
4. Observe validation result

**Expected Results:**
- Calendar may disable past dates
- Or error message "Expiry date must be in future" displays
- Past date is not accepted
- User must select valid future date

---

### 11. Field Maximum Length Validation

**Objective**: Verify field length restrictions

**Seed**: Card details section is open

#### 11.1 Oversized Card Description
**Steps:**
1. Attempt to enter very long description (5000+ characters)
2. Observe field behavior
3. Click "Save" button

**Expected Results:**
- Field limits input to maximum length
- Or validation error displays
- Oversized data is rejected
- User receives clear error message

---

## Edge Cases

### 12. Special Characters in Card Name

**Objective**: Verify handling of special characters

**Seed**: New Card form is open

#### 12.1 Enter Special Characters
**Steps:**
1. Enter card name with special characters: "Test@#$%^&*()"
2. Click "Save" button
3. Verify handling

**Expected Results:**
- Either special characters are accepted
- Or validation error explains which characters are not allowed
- Behavior is consistent and documented

---

### 13. Concurrent Save Operations

**Objective**: Verify system handles rapid saves

**Seed**: Card form is open with data

#### 13.1 Double Click Save
**Steps:**
1. Fill card form with valid data
2. Rapidly click "Save" button twice
3. Observe system behavior

**Expected Results:**
- System prevents duplicate save
- Only one save operation executes
- User sees single "Card Updated." message
- No duplicate records created

---

### 14. Session Timeout During Save

**Objective**: Verify behavior if session expires during operation

**Seed**: User is logged in and form is open

#### 14.1 Session Expires During Save
**Steps:**
1. Fill card form
2. Wait for session to expire (if possible in test environment)
3. Click "Save" button
4. Observe redirect/error handling

**Expected Results:**
- User is redirected to login page
- Error message explains session expired
- Form data may be lost or recovered
- No partial saves occur

---

## Test Data

| Field | Value | Notes |
|-------|-------|-------|
| Email | devnerdqa1@outlook.com | Test account |
| Password | Usa@12345 | Test account password |
| Card Name | Test card 20-11 | Format includes date |
| Catalog Type | 3 | Loyalty program type |
| Description | Food Point Test | Short descriptive text |
| Organization | Long Range LLC | Business name |
| Expiry Type | Fixed date | November 30 |
| Card Prefix | Test20-11 | Custom identifier |
| Card Suffix | 0000 | Card number ending |
| QR Type | 3 | QR code format version |
| Language | English (Australia) | Display language |
| Seed Padding | 0 | Card number generation padding |

---

## Success Criteria

✅ **Test passes when:**
1. All form fields accept correct input
2. All "Save" operations complete without errors
3. "Card Updated." message displays after each save
4. Card appears in My Cards list with all configurations
5. No validation errors for valid data
6. Card can be edited and configurations persist
7. Card status shows as Published/Active
8. All saved values match entered values exactly

❌ **Test fails when:**
1. Save operation returns error
2. Success message does not appear
3. Saved data differs from entered data
4. Card does not appear in My Cards list
5. Form validation rejects valid data
6. Session is lost during operation
7. Duplicate records are created
8. Page crashes or becomes unresponsive

---

## Browser Compatibility

- **Chromium**: Primary browser
- **Firefox**: Supported
- **WebKit (Safari)**: Supported

---

## Performance Baseline

| Operation | Expected Time | Acceptable Range |
|-----------|---------------|-----------------|
| Login | < 3 seconds | < 5 seconds |
| Navigate to My Cards | < 2 seconds | < 3 seconds |
| Open New Card form | < 2 seconds | < 3 seconds |
| Save card details | < 2 seconds | < 4 seconds |
| Full card setup | < 15 seconds | < 30 seconds |

---

## Notes

- This test demonstrates complete card lifecycle from creation through configuration
- Multiple saves are required as different sections use separate save buttons
- Success message "Card Updated." confirms each section save
- Card numbering options use HTML IDs for direct field access
- Date picker uses calendar widget for date selection
- Language selection includes search functionality for filtering
- QR code and numbering options are advanced configurations for loyalty programs
