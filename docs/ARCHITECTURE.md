# Framework Architecture & Design

## System Overview

The framework is built on several layers:

1. **Test Layer** - Test specifications (login, products, cart, checkout)
2. **Page Object Layer** - UI abstractions for each page
3. **Base Layer** - Common functionality
4. **Utility Layer** - Logging, waits, assertions
5. **Configuration Layer** - Test data and settings

## Layer Breakdown

### 1. Test Layer
- login.spec.js (7 tests)
- products.spec.js (8 tests)
- cart.spec.js (7 tests)
- checkout.spec.js (6 tests)
- edgeCases.spec.js (2 tests)

Each test file uses page objects to interact with the application.

### 2. Page Object Layer

Each page has:
- Selectors (locators for UI elements)
- Methods (user actions)
- Assertions (state verification)
- Logging (action tracking)

Example: ProductsPage
- Selectors: productList, addToCartButton, sortDropdown
- Methods: addProductToCart(), sortProducts()
- Logging: logger.info() calls

### 3. Base Layer

BasePage.js provides:
- Common methods: click(), fill(), getText()
- Navigation: goto()
- Screenshots: takeScreenshot()
- Waits: waitForNavigation()

All page objects extend BasePage.

### 4. Utility Layer

**logger.js**
- File-based logging
- Console output
- Log levels (info, warn, error, debug)

**waitUtils.js**
- waitForElementVisible()
- waitForElementHidden()
- waitForNavigation()
- waitForURL()
- No hardcoded timeouts

**assertUtils.js**
- assertElementVisible()
- assertElementHasText()
- assertURLMatches()
- assertElementCount()

### 5. Configuration Layer

**config.js**
- Base URL
- Timeouts
- Logging settings
- Environment URLs

**testData.js**
- Valid/invalid users
- Product names
- Checkout data
- Sort options

## Design Patterns Used

### Page Object Model (POM)
Each page has:
1. Locators (selectors)
2. Methods (actions)
3. State verification

Benefits:
- Maintainable
- Reusable
- Easy to update UI changes
- Clear separation of concerns

### Single Responsibility Principle
- Each class has one purpose
- LoginPage - login functionality
- ProductsPage - product interactions
- CartPage - cart operations

### DRY (Don't Repeat Yourself)
- Helper functions: loginAndAddItems()
- Reusable methods in BasePage
- Shared test data

### Explicit Over Implicit
- Explicit waits (not hardcoded delays)
- Explicit assertions
- Clear method names

## Data Flow

1. Test Case
   ↓
2. Page Object (interaction)
   ↓
3. BasePage (common action)
   ↓
4. Playwright API (browser action)
   ↓
5. Logger & Assert (record result)

## Test Execution Flow

```
npm test
  ↓
playwright.config.js (configuration)
  ↓
tests/specs/*.spec.js (test files)
  ↓
Page Objects (interact with UI)
  ↓
Assertions (verify results)
  ↓
Logger (record logs)
  ↓
Reports (html, json, console)
```

## File Interdependencies

```
Test Specs
    ↓
Page Objects
    ↓
BasePage
    ↓
Utils (Logger, Wait, Assert)
    ↓
Config & TestData
```

## Scalability

To add new tests:

1. Create test case in spec file
2. Use existing page objects
3. If new page needed:
   - Create PageObject extending BasePage
   - Add selectors
   - Add methods
   - Add logging

Example adding new test:
```javascript
test('New test', async ({ page }) => {
  const cartPage = new CartPage(page);
  await cartPage.proceedToCheckout();
  // assertions...
});
```

## Error Handling

- Login failures logged with messages
- Element not found → retry with wait
- Network timeout → retry in config
- Assertion failure → screenshot captured

## Logging Strategy

INFO: User actions
WARN: Unexpected behavior
ERROR: Test failures
DEBUG: Detailed info

Example:
```javascript
logger.info('Clicking login button');
logger.error('Login failed: Invalid credentials');
```

