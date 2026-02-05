# Demoblaze Auth & Cart Test Plan

## Application Overview

Comprehensive test plan for Demoblaze: Sign up, Sign in, and Add to Cart flows. Covers happy paths, negative cases, and validation checks, saved as Markdown.

## Test Scenarios

### 1. Authentication (Sign up / Sign in)

**Seed:** `tests/seed.spec.js`

#### 1.1. Sign up — successful (happy path)

**File:** `tests/signup/successful-signup.spec.js`

**Steps:**
  1. Start with a fresh browser session (clear cookies and localStorage).
  2. Navigate to https://demoblaze.com/.
  3. Click the 'Sign up' link in the top navigation.
  4. Fill 'Username' with a unique value (e.g., user_{timestamp}) and 'Password' with a valid password (e.g., P@ssw0rd!123).
  5. Click 'Sign up'.
  6. Handle browser alert and confirm the alert indicates success (e.g., 'Sign up successful').
  7. Close the modal.

**Expected Results:**
  - A success alert appears and is dismissible.
  - No application errors occur; account can be used for sign in.

#### 1.2. Sign up — existing username (negative)

**File:** `tests/signup/existing-username.spec.js`

**Steps:**
  1. Open https://demoblaze.com/.
  2. Click 'Sign up'.
  3. Enter a known existing username and a valid password.
  4. Click 'Sign up'.
  5. Handle browser alert and capture the message.

**Expected Results:**
  - An informative alert appears indicating the username exists (observed: 'This user already exist.').
  - The app remains stable and the modal is closable.

#### 1.3. Sign up — input validation and edge cases

**File:** `tests/signup/validation-edgecases.spec.js`

**Steps:**
  1. Open 'Sign up' modal.
  2. Test empty username/password by submitting the form; record response.
  3. Test a very long username (>256 chars) and a username containing special/unicode characters; submit and capture behavior.
  4. Test an input containing potential injection payloads (e.g., '<script>alert(1)</script>') and capture behavior.

**Expected Results:**
  - App handles invalid/edge inputs gracefully with clear feedback or safe error alerts; no script execution or app crashes.

#### 1.4. Sign in — successful (happy path)

**File:** `tests/signin/successful-signin.spec.js`

**Steps:**
  1. Create or ensure an existing account (use Sign up step in the test if needed).
  2. Open https://demoblaze.com/.
  3. Click 'Log in'.
  4. Enter valid credentials and click 'Log in'.
  5. Handle any alert and verify the UI displays authenticated elements (e.g., 'Welcome {username}').

**Expected Results:**
  - User is logged in; UI reflects authenticated state (username displayed or equivalent).
  - No JS errors are thrown.

#### 1.5. Sign in — invalid credentials and validation

**File:** `tests/signin/invalid-credentials.spec.js`

**Steps:**
  1. Open 'Log in' modal.
  2. Attempt to log in with wrong password and capture alert (observed: 'Wrong password.').
  3. Attempt to log in with a non-existent username and capture alert.
  4. Attempt to log in with empty fields and capture behavior.

**Expected Results:**
  - Appropriate informative alerts appear for bad credentials, and empty input is handled without crashes.

### 2. Shopping Cart

**Seed:** `tests/seed.spec.js`

#### 2.1. Add to cart — single product (happy path)

**File:** `tests/cart/add-single-product.spec.js`

**Steps:**
  1. Start with a clean session (clear cookies).
  2. Navigate to https://demoblaze.com/ and open a product page (e.g., 'Samsung galaxy s6').
  3. Click 'Add to cart' and handle the alert confirming addition (expected: 'Product added').
  4. Open 'Cart' and verify the product row is present with correct Title and Price; verify Total equals item price.

**Expected Results:**
  - Alert 'Product added' is shown and dismissible.
  - Cart displays the added product and the Total equals the product price.

#### 2.2. Add to cart — multiple products and totals

**File:** `tests/cart/add-multiple-products.spec.js`

**Steps:**
  1. Clear session/cart.
  2. Add two different products via their product pages (accepting 'Product added' alert each time).
  3. Open Cart and verify both product rows with correct prices.
  4. Verify Total equals the sum of both product prices.

**Expected Results:**
  - Both products appear with correct prices; Total equals the sum.

#### 2.3. Delete item from cart and verify total

**File:** `tests/cart/delete-item.spec.js`

**Steps:**
  1. Add a product to the cart.
  2. Open Cart page.
  3. Click 'Delete' for the item and confirm removal.
  4. Verify the row is removed and Total updates accordingly.

**Expected Results:**
  - Item row is removed from the cart and Total reflects the remaining items (or zero if empty).

#### 2.4. Cart persistence across pages (basic)

**File:** `tests/cart/persistence.spec.js`

**Steps:**
  1. Add a product to the cart.
  2. Navigate to another site page (Home or product list) then return to Cart.
  3. Verify the previously added item remains in the Cart.

**Expected Results:**
  - Cart retains items between navigation within the same session (if supported by the app).
