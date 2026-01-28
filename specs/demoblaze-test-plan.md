# DemoBlaze E-commerce Application Test Plan

## Application Overview

DemoBlaze is a web-based e-commerce application for selling electronics (phones, laptops, and monitors). The application features user authentication (sign up and login), product catalog browsing, shopping cart functionality, and order placement. The test plan covers critical user flows including user registration, authentication, and shopping operations.

## Test Scenarios

### 1. User Registration - Sign Up

**Seed:** `tests/seed.spec.js`

#### 1.1. Sign up with valid credentials

**File:** `tests/signup/valid-signup.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Sign up' link in the navigation menu
  3. Enter a valid username (e.g., 'testuser123') in the Username field
  4. Enter a valid password (e.g., 'Password@123') in the Password field
  5. Click the 'Sign up' button
  6. Observe the alert or confirmation message

**Expected Results:**
  - Sign up modal dialog appears with Username and Password input fields
  - Username field accepts text input
  - Password field accepts text input
  - Sign up button is clickable
  - Success confirmation appears (alert with success message or modal closes)
  - User is registered and can proceed to log in

#### 1.2. Sign up with duplicate username

**File:** `tests/signup/duplicate-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Sign up' link
  3. Enter an existing username that was previously registered (e.g., 'existinguser')
  4. Enter a password in the Password field
  5. Click the 'Sign up' button
  6. Observe the response message

**Expected Results:**
  - Sign up modal displays
  - Sign up button submits the form
  - Error message appears indicating the username already exists (e.g., 'This user already exist.')
  - User is not registered with the duplicate username

#### 1.3. Sign up with empty username

**File:** `tests/signup/empty-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Sign up' link
  3. Leave the Username field empty
  4. Enter a valid password in the Password field
  5. Click the 'Sign up' button
  6. Observe the validation behavior

**Expected Results:**
  - Sign up modal appears
  - Username field is empty
  - Either a validation error message appears (e.g., 'Username cannot be empty')
  - Or the form submission is prevented without attempting to register

#### 1.4. Sign up with empty password

**File:** `tests/signup/empty-password.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Sign up' link
  3. Enter a valid username in the Username field
  4. Leave the Password field empty
  5. Click the 'Sign up' button
  6. Observe the validation behavior

**Expected Results:**
  - Sign up modal appears
  - Password field is empty
  - Either a validation error message appears (e.g., 'Password cannot be empty')
  - Or the form submission is prevented without attempting to register

#### 1.5. Sign up and close modal before submission

**File:** `tests/signup/close-modal.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Sign up' link
  3. Enter test data in Username and Password fields
  4. Click the 'Close' button (X button) on the Sign up modal
  5. Verify the modal is closed

**Expected Results:**
  - Sign up modal appears with Close button visible
  - Data entered in the fields is displayed
  - Clicking Close button dismisses the modal without registration
  - User returns to the home page

#### 1.6. Sign up with special characters in username

**File:** `tests/signup/special-chars-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Sign up' link
  3. Enter a username with special characters (e.g., 'user@#$%')
  4. Enter a valid password
  5. Click the 'Sign up' button
  6. Observe if the username is accepted or rejected

**Expected Results:**
  - Sign up modal displays
  - Username field accepts or rejects special characters (behavior is consistent)
  - Either registration succeeds or an error message appears
  - Application handles special characters appropriately

### 2. User Authentication - Log In

**Seed:** `tests/seed.spec.js`

#### 2.1. Log in with valid credentials

**File:** `tests/login/valid-login.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Log in' link in the navigation menu
  3. Enter a valid registered username (e.g., 'testuser123')
  4. Enter the correct password for that user
  5. Click the 'Log in' button
  6. Observe the response and application state

**Expected Results:**
  - Log in modal dialog appears with Username and Password input fields
  - Both input fields accept text entry
  - Log in button is clickable
  - Success confirmation appears (alert with success message or modal closes)
  - User is logged in and navigation may update to show logged-in state

#### 2.2. Log in with incorrect password

**File:** `tests/login/incorrect-password.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Log in' link
  3. Enter a valid username
  4. Enter an incorrect password
  5. Click the 'Log in' button
  6. Observe the error message

**Expected Results:**
  - Log in modal displays
  - Form submission is processed
  - Error message appears indicating authentication failure (e.g., 'Wrong password.' or 'User or password incorrect')
  - User is not logged in and remains on the log in page

#### 2.3. Log in with non-existent username

**File:** `tests/login/nonexistent-user.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Log in' link
  3. Enter a username that does not exist (e.g., 'nonexistentuser12345')
  4. Enter any password
  5. Click the 'Log in' button
  6. Observe the error message

**Expected Results:**
  - Log in modal appears
  - Form submission is processed
  - Error message appears indicating user not found (e.g., 'User does not exist.' or similar)
  - User is not logged in

#### 2.4. Log in with empty username

**File:** `tests/login/empty-username.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Log in' link
  3. Leave the Username field empty
  4. Enter a valid password
  5. Click the 'Log in' button
  6. Observe the validation behavior

**Expected Results:**
  - Log in modal appears
  - Username field is empty
  - Either a validation error appears or submission is prevented
  - User is not logged in

#### 2.5. Log in with empty password

**File:** `tests/login/empty-password.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Log in' link
  3. Enter a valid username
  4. Leave the Password field empty
  5. Click the 'Log in' button
  6. Observe the validation behavior

**Expected Results:**
  - Log in modal appears
  - Password field is empty
  - Either a validation error appears or submission is prevented
  - User is not logged in

#### 2.6. Log in and close modal without submission

**File:** `tests/login/close-modal.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the 'Log in' link
  3. Enter valid credentials
  4. Click the 'Close' button on the Log in modal
  5. Verify the modal is closed

**Expected Results:**
  - Log in modal appears with Close button
  - Clicking Close button dismisses the modal without attempting to log in
  - User returns to the home page
  - User is not logged in

### 3. Shopping Cart - Add to Cart

**Seed:** `tests/seed.spec.js`

#### 3.1. Add single product to cart from product detail page

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on a product from the product list (e.g., 'Samsung galaxy s6')
  3. Verify the product detail page loads showing product name, price, description
  4. Click the 'Add to cart' link/button
  5. Handle the alert/confirmation message
  6. Navigate to the Cart page by clicking the 'Cart' link in the navigation

**Expected Results:**
  - Product detail page displays correctly with product information
  - Add to cart link is visible and clickable
  - Clicking Add to cart shows a success confirmation (alert with 'Product added' message)
  - Cart page displays the added product with correct name and price
  - Product appears in the cart table with columns: Pic, Title, Price, and delete option

#### 3.2. Add multiple products to cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on the first product (e.g., 'Samsung galaxy s6')
  3. Click 'Add to cart' button and handle the confirmation
  4. Navigate back to home page by clicking 'Home' or 'PRODUCT STORE' link
  5. Click on a different product (e.g., 'Nokia lumia 1520')
  6. Click 'Add to cart' button and handle the confirmation
  7. Navigate back to home page
  8. Click on a third product (e.g., 'Nexus 6')
  9. Click 'Add to cart' button and handle the confirmation
  10. Navigate to Cart page

**Expected Results:**
  - All three products are successfully added to cart (each shows 'Product added' alert)
  - Cart page displays all three products with their correct details
  - Cart table shows three rows with Product Pic, Title, Price, and delete option for each
  - Total price is calculated correctly as the sum of all product prices

#### 3.3. Add product to cart and verify product details

**File:** `tests/cart/verify-product-details.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Note the price of a product on the home page (e.g., 'Samsung galaxy s6' - $360)
  3. Click on the product to view details
  4. Verify the product details match the home page information
  5. Click 'Add to cart'
  6. Navigate to Cart page
  7. Verify the product in the cart has the same price and name as displayed

**Expected Results:**
  - Product information is consistent across home page and product detail page
  - Price on the detail page matches the home page price
  - Product added to cart maintains the same name and price
  - No data corruption or transformation occurs during add to cart operation

#### 3.4. Add product to cart without authentication

**File:** `tests/cart/add-without-auth.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/ without logging in
  2. Click on any product
  3. Click 'Add to cart' button
  4. Handle the confirmation message
  5. Navigate to Cart page

**Expected Results:**
  - Add to cart operation succeeds without requiring authentication
  - Product is added to the cart
  - Cart page displays the added product
  - Shopping is allowed for anonymous users

#### 3.5. View cart with empty state

**File:** `tests/cart/empty-cart.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Do not add any products to cart
  3. Click on the 'Cart' link in the navigation

**Expected Results:**
  - Cart page loads
  - Cart table shows header row (Pic, Title, Price, x) but no product rows
  - Total amount displays as 0 or is not shown
  - Place Order button may be disabled or visible but non-functional

#### 3.6. Remove product from cart

**File:** `tests/cart/remove-from-cart.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Add two products to cart (e.g., Samsung galaxy s6 and Nokia lumia 1520)
  3. Navigate to Cart page
  4. Verify both products are in the cart
  5. Click the 'x' (delete) button for the first product
  6. Observe the cart update

**Expected Results:**
  - Both products initially appear in the cart
  - Delete button (x) is visible for each product
  - Clicking delete removes the product from the cart
  - Remaining product is still in the cart
  - Cart total is updated to reflect the remaining product only

### 4. Shopping Cart - Checkout and Order

**Seed:** `tests/seed.spec.js`

#### 4.1. View total price calculation

**File:** `tests/checkout/total-calculation.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Add Samsung galaxy s6 ($360) to cart
  3. Add Nokia lumia 1520 ($820) to cart
  4. Add Nexus 6 ($650) to cart
  5. Navigate to Cart page
  6. Observe the Total amount displayed

**Expected Results:**
  - Cart displays all three products
  - Total price is calculated as sum: $360 + $820 + $650 = $1830
  - Total is displayed prominently on the cart page
  - All prices include tax as noted on the product pages

#### 4.2. Click Place Order button with items in cart

**File:** `tests/checkout/place-order.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Add at least one product to cart
  3. Navigate to Cart page
  4. Verify products are in the cart
  5. Click the 'Place Order' button
  6. Observe what dialog or form appears

**Expected Results:**
  - Place Order button is visible and clickable when cart has items
  - Clicking Place Order triggers an order form or checkout modal
  - Order form requests customer information (e.g., Name, Country, City, etc.)
  - Form provides input fields for order details

#### 4.3. Place Order button with empty cart

**File:** `tests/checkout/empty-cart-order.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Do not add any products to cart
  3. Navigate to Cart page
  4. Observe the Place Order button state

**Expected Results:**
  - Place Order button may be disabled (grayed out) or hidden
  - Or clicking it shows an error/warning message
  - User cannot proceed with checkout when cart is empty

### 5. Product Browsing and Navigation

**Seed:** `tests/seed.spec.js`

#### 5.1. Browse products by category

**File:** `tests/browse/category-navigation.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Observe the Categories section on the left side (Phones, Laptops, Monitors)
  3. Click on 'Phones' category
  4. Observe the products displayed
  5. Click on 'Laptops' category
  6. Observe the products displayed
  7. Click on 'Monitors' category
  8. Observe the products displayed

**Expected Results:**
  - Categories are displayed in the left sidebar
  - Clicking a category filters products to show only items in that category
  - Phones category shows mobile devices (Samsung galaxy s6, Nokia lumia 1520, Nexus 6, etc.)
  - Laptops category shows laptop products (Sony vaio i5, Sony vaio i7, etc.)
  - Monitors category shows monitor products if available
  - Product list updates without page reload

#### 5.2. View product detail page

**File:** `tests/browse/product-details.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Click on any product link or image
  3. Observe the product detail page

**Expected Results:**
  - Product detail page displays: product image/carousel, name, price, description
  - Price clearly shows the cost including tax notation
  - Product description provides detailed specifications
  - Add to cart button is prominently displayed
  - Navigation breadcrumbs or back button allows returning to product list

#### 5.3. Pagination - Next and Previous buttons

**File:** `tests/browse/pagination.spec.ts`

**Steps:**
  1. Navigate to https://demoblaze.com/
  2. Observe the product list showing first page of products
  3. Click the 'Next' button in the product pagination
  4. Observe the next set of products
  5. Click the 'Previous' button
  6. Observe the product list returns to the first page

**Expected Results:**
  - Products are displayed in paginated format
  - Next and Previous buttons are visible at the bottom of the product list
  - Next button shows the next set of products
  - Previous button returns to the previous page
  - Pagination allows browsing through all available products
