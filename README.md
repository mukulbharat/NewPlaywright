# SauceDemo Automation Framework

## Overview

A complete End-to-End Automation Framework built with Playwright and JavaScript, following the Page Object Model (POM) design pattern. This framework automates testing of the SauceDemo website with 30 comprehensive test cases.

### Framework Highlights
- 30 High-Quality Test Cases
- Page Object Model Architecture
- No Hardcoded Waits
- Comprehensive Logging
- Cross-Browser Testing (Chrome, Firefox, Safari)
- HTML & Console Reporting
- Reusable Utilities
- Parameterized Test Data

## Folder Structure

```
saucedemo-automation-framework/
├── src/
│   ├── base/
│   │   └── BasePage.js
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── ProductsPage.js
│   │   ├── CartPage.js
│   │   ├── CheckoutPage.js
│   │   └── CheckoutCompletePage.js
│   ├── utils/
│   │   ├── logger.js
│   │   ├── waitUtils.js
│   │   └── assertUtils.js
│   └── config/
│       └── config.js
│
├── tests/
│   ├── specs/
│   │   ├── login.spec.js (7 tests)
│   │   ├── products.spec.js (8 tests)
│   │   ├── cart.spec.js (7 tests)
│   │   ├── checkout.spec.js (6 tests)
│   │   └── edgeCases.spec.js (2 tests)
│   └── data/
│       └── testData.js
│
├── reports/
│   ├── html/
│   ├── screenshots/
│   └── logs/
│
├── docs/
│   └── TEST_CASES.md
│
├── package.json
├── playwright.config.js
└── README.md
```

## 30 Test Cases Coverage

**Login Tests (7)**: Valid login, empty fields, locked user, invalid password
**Products Tests (8)**: Page load, sorting, add/remove items
**Cart Tests (7)**: View cart, remove items, continue shopping, totals
**Checkout Tests (6)**: Complete checkout, missing fields, cancel, summary
**Edge Cases (2)**: Direct URL access without login, without cart items

## Setup Instructions

### Prerequisites
- Node.js v14+
- npm v6+

### Installation

```bash
# Clone and navigate
git clone <repo-url>
cd saucedemo-automation-framework

# Install dependencies
npm install

# Install browsers
npx playwright install

# Create directories
mkdir -p reports/html reports/screenshots reports/logs
```

## Running Tests

```bash
# Run all tests
npm test

# Run with browser visible
npm run test:headed

# Run specific suite
npm run test:login
npm run test:products
npm run test:cart
npm run test:checkout
npm run test:edge

# Debug mode
npm run test:debug

# View report
npm run test:report
```

## Test Reports

- HTML Report: reports/html/index.html
- Logs: reports/logs/test-*.log
- Screenshots: reports/screenshots/ (on failure)
- JSON: reports/test-results.json

## Architecture

### Page Object Model (POM)
Each page has selectors, methods, assertions, and logging.

### No Hardcoded Waits
All waits are explicit using WaitUtils.

### Example Test
```javascript
test('Add product to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login('standard_user', 'secret_sauce');
  
  const productsPage = new ProductsPage(page);
  await productsPage.addProductToCart('Sauce Labs Backpack');
  expect(await productsPage.getCartItemCount()).toBe(1);
});
```

## Code Quality

- No hardcoded secrets
- Explicit waits only
- Proper naming conventions
- Centralized configuration
- Comprehensive logging
- DRY principle
- Single Responsibility

## Configuration

### playwright.config.js
- baseURL: https://www.saucedemo.com/
- timeout: 30000ms
- workers: 1 (sequential)
- reporters: html, list, json

### config.js
- URLs, timeouts, logging settings
- Environment configuration

### testData.js
- Valid/invalid users
- Product names
- Checkout data

## Key Files Explained

**BasePage.js**: Base class with common methods
- click(), fill(), getText(), isElementVisible()

**LoginPage.js**: Login functionality
- login(), enterUsername(), getErrorMessage()

**ProductsPage.js**: Product interactions
- addProductToCart(), sortProducts(), getCartItemCount()

**CartPage.js**: Cart operations
- removeItemFromCart(), proceedToCheckout(), calculateCartTotal()

**CheckoutPage.js**: Checkout form
- fillCheckoutFormStepOne(), getOrderSummary()

**CheckoutCompletePage.js**: Order confirmation
- verifyCheckoutComplete(), getCompleteHeaderText()

**logger.js**: File + console logging
**waitUtils.js**: Explicit waits
**assertUtils.js**: Reusable assertions

## Debugging

```bash
# Debug specific test
npm run test:debug

# View logs
cat reports/logs/test-*.log

# Slow execution
# Edit playwright.config.js: slowMo: 1000
```

## Dependencies

Only @playwright/test required - no heavy dependencies!

```json
{
  "@playwright/test": "^1.40.0"
}
```

## CI/CD Ready

Works with:
- GitHub Actions
- Jenkins
- GitLab CI
- Azure Pipelines

## Features

✓ 30 comprehensive test cases
✓ Page Object Model
✓ Logging and reporting
✓ Cross-browser support
✓ Explicit waits
✓ Parameterized data
✓ Reusable utilities
✓ Scalable architecture

## Support

Check logs in reports/logs/
View screenshots in reports/screenshots/
Run npm run test:report for HTML report

