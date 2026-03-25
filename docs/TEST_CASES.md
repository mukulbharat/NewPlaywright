# SauceDemo Automation Test Cases

## Test Case Summary: 30 Total Test Cases

---

## Category 1: LOGIN TESTS (7 Test Cases)

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Type |
|-------|-------|---------------|-------|-----------------|----------|------|
| TC_LOGIN_001 | Valid login with standard user | Browser on login page | 1. Enter valid username 2. Enter valid password 3. Click login | Redirected to inventory page | P0 | Positive |
| TC_LOGIN_002 | Login with empty username | Browser on login page | 1. Leave username empty 2. Enter password 3. Click login | Error message displayed | P0 | Negative |
| TC_LOGIN_003 | Login with empty password | Browser on login page | 1. Enter username 2. Leave password empty 3. Click login | Error message displayed | P0 | Negative |
| TC_LOGIN_004 | Login with empty credentials | Browser on login page | 1. Leave username empty 2. Leave password empty 3. Click login | Error message displayed | P0 | Negative |
| TC_LOGIN_005 | Login with locked out user | Browser on login page | 1. Enter locked_out_user 2. Enter password 3. Click login | Locked out error message | P1 | Negative |
| TC_LOGIN_006 | Login with invalid password | Browser on login page | 1. Enter valid username 2. Enter wrong password 3. Click login | Error message displayed | P1 | Negative |
| TC_LOGIN_007 | Valid login with performance glitch user | Browser on login page | 1. Enter performance_glitch_user 2. Enter password 3. Click login | Redirected to inventory page | P2 | Positive |

---

## Category 2: PRODUCTS PAGE TESTS (8 Test Cases)

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Type |
|-------|-------|---------------|-------|-----------------|----------|------|
| TC_PROD_001 | Verify products page loads with all items | User logged in | 1. Navigate to inventory page | All 6 products displayed | P0 | Positive |
| TC_PROD_002 | Sort products by name A to Z | User logged in on products page | 1. Select "Name (A to Z)" from dropdown | Products sorted alphabetically | P1 | Positive |
| TC_PROD_003 | Sort products by name Z to A | User logged in on products page | 1. Select "Name (Z to A)" from dropdown | Products sorted in reverse alphabetically | P1 | Positive |
| TC_PROD_004 | Sort products by price low to high | User logged in on products page | 1. Select "Price (low to high)" from dropdown | Products sorted by price ascending | P1 | Positive |
| TC_PROD_005 | Sort products by price high to low | User logged in on products page | 1. Select "Price (high to low)" from dropdown | Products sorted by price descending | P1 | Positive |
| TC_PROD_006 | Add single product to cart | User logged in on products page | 1. Click "Add to cart" for Backpack | Cart badge shows 1 item | P0 | Positive |
| TC_PROD_007 | Add multiple products to cart | User logged in on products page | 1. Add Backpack 2. Add Bike Light 3. Add Jacket | Cart badge shows 3 items | P0 | Positive |
| TC_PROD_008 | Remove product from cart | User logged in with items in cart | 1. Click "Remove" button on a product | Product removed, badge updated | P1 | Positive |

---

## Category 3: CART TESTS (7 Test Cases)

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Type |
|-------|-------|---------------|-------|-----------------|----------|------|
| TC_CART_001 | View empty cart | User logged in without items in cart | 1. Click cart icon | Empty cart message displayed | P1 | Positive |
| TC_CART_002 | View cart with items | User logged in with items in cart | 1. Click cart icon | Cart items displayed with prices | P0 | Positive |
| TC_CART_003 | Remove item from cart page | User logged in with items in cart | 1. Click cart 2. Click remove button on item | Item removed from cart | P1 | Positive |
| TC_CART_004 | Continue shopping from cart | User logged in viewing cart | 1. Click "Continue Shopping" button | Redirected to products page | P1 | Positive |
| TC_CART_005 | Verify cart persists after navigation | User logged in with items in cart | 1. Add item to cart 2. Continue shopping 3. Click cart | Cart items still present | P1 | Edge |
| TC_CART_006 | Verify cart total calculation | User logged in with multiple items | 1. Add 3 items to cart | Total price calculated correctly | P2 | Positive |
| TC_CART_007 | Remove all items from cart | User logged in with items in cart | 1. Click cart 2. Remove all items | Cart becomes empty | P2 | Positive |

---

## Category 4: CHECKOUT TESTS (6 Test Cases)

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Type |
|-------|-------|---------------|-------|-----------------|----------|------|
| TC_CHECKOUT_001 | Complete successful checkout | User in cart with items | 1. Click checkout 2. Fill form 3. Click continue 4. Click finish | Order confirmation displayed | P0 | Positive |
| TC_CHECKOUT_002 | Checkout with missing first name | User on checkout step 1 | 1. Leave first name empty 2. Enter last name 3. Enter postal code 4. Click continue | Error message displayed | P1 | Negative |
| TC_CHECKOUT_003 | Checkout with missing last name | User on checkout step 1 | 1. Enter first name 2. Leave last name empty 3. Enter postal code 4. Click continue | Error message displayed | P1 | Negative |
| TC_CHECKOUT_004 | Checkout with missing postal code | User on checkout step 1 | 1. Enter first name 2. Enter last name 3. Leave postal code empty 4. Click continue | Error message displayed | P1 | Negative |
| TC_CHECKOUT_005 | Cancel checkout and return to cart | User on checkout step 1 | 1. Click cancel button | Redirected back to cart page | P2 | Positive |
| TC_CHECKOUT_006 | Verify order summary on step 2 | User on checkout step 2 | 1. Verify subtotal, tax and total displayed | Order summary visible with calculations | P1 | Positive |

---

## Category 5: EDGE CASES (2 Test Cases)

| TC ID | Title | Preconditions | Steps | Expected Result | Priority | Type |
|-------|-------|---------------|-------|-----------------|----------|------|
| TC_EDGE_001 | Direct URL access to cart without login | Browser not logged in | 1. Navigate directly to /cart.html | Redirected to login page | P2 | Edge |
| TC_EDGE_002 | Direct URL access to checkout without items | User logged in, no items in cart | 1. Navigate directly to /checkout-step-one.html 2. Complete checkout | Checkout process continues | P2 | Edge |

---

## Test Coverage Summary

- **Total Test Cases**: 30
- **Positive Tests**: 20
- **Negative Tests**: 8
- **Edge Cases**: 2
- **P0 Priority**: 8
- **P1 Priority**: 16
- **P2 Priority**: 6

## Functionalities Covered

✓ Login (Valid, Invalid, Empty, Locked)
✓ Product Navigation & Sorting
✓ Add/Remove Items
✓ Cart Management
✓ Checkout Flow
✓ Error Handling
✓ Session Management
✓ URL Access Control

