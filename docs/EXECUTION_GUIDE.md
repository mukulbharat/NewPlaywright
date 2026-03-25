# Test Execution Guide

## Quick Start

```bash
# 1. Install dependencies
npm install && npx playwright install

# 2. Run all tests
npm test

# 3. View report
npm run test:report
```

## Execution Commands

### Run All Tests
```bash
npm test
```
- Runs all 30 test cases in headless mode
- Cross-browser: Chrome, Firefox, Safari
- Generates HTML report

### Run Specific Test Suites

```bash
# Login tests (7 tests)
npm run test:login

# Products tests (8 tests)
npm run test:products

# Cart tests (7 tests)
npm run test:cart

# Checkout tests (6 tests)
npm run test:checkout

# Edge cases (2 tests)
npm run test:edge
```

### Run in Headed Mode
```bash
npm run test:headed
```
- Opens browser window
- Shows test execution visually
- Useful for debugging

### Debug Mode
```bash
npm run test:debug
```
- Opens Playwright Inspector
- Step through test execution
- Inspect DOM and network

### Run Specific Test
```bash
npx playwright test tests/specs/login.spec.js
npx playwright test tests/specs/login.spec.js -g "Valid login"
```

### Run with Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run with Specific Reporter
```bash
# HTML only
npx playwright test --reporter=html

# JSON only
npx playwright test --reporter=json

# List only
npx playwright test --reporter=list
```

## Report Generation

### View HTML Report
```bash
npm run test:report
```
- Opens interactive HTML report
- Shows test status, duration, traces
- Screenshots on failure

### Access Report Files
- HTML: `reports/html/index.html`
- JSON: `reports/test-results.json`
- Logs: `reports/logs/test-*.log`
- Screenshots: `reports/screenshots/`

## Expected Outcomes

### Successful Test Run
```
Running 30 tests

✓ TC_LOGIN_001 - Valid login (850ms)
✓ TC_LOGIN_002 - Empty username (620ms)
✓ TC_PROD_001 - Products page loads (1200ms)
...

30 passed (45s)
```

### Failed Test
```
✗ TC_CHECKOUT_001 - Complete checkout (3500ms)

Error: Expected "false" to be "true"
  at CheckoutPage.js:45
```

## Troubleshooting

### All Tests Fail
- Check internet connection
- Verify SauceDemo is accessible
- Check credentials in testData.js

### Timeout Errors
- Increase timeout in playwright.config.js
- Check app performance
- Verify explicit waits

### Element Not Found
- Update selectors if app UI changed
- Check browser compatibility
- View screenshots in reports/

### Report Not Generated
```bash
# Create directories
mkdir -p reports/html reports/screenshots reports/logs

# Run tests again
npm test
```

## Debugging Steps

### 1. View Logs
```bash
cat reports/logs/test-*.log | grep ERROR
```

### 2. Check Screenshots
```bash
open reports/screenshots/  # Mac
explorer reports\screenshots\  # Windows
```

### 3. Use Debug Mode
```bash
npm run test:debug
```

### 4. Add Console Logs
Edit test file and add:
```javascript
console.log('Debug info:', await page.url());
```

## Performance Tips

### Faster Execution
```bash
# Run tests in parallel (if possible)
npx playwright test --workers=4
```

### Slower for Debugging
```bash
# Edit playwright.config.js
slowMo: 1000  // 1 second between actions
```

## Test Data Management

### Change Test Credentials
Edit `tests/data/testData.js`:
```javascript
const VALID_USERS = {
  standardUser: {
    username: 'your_username',
    password: 'your_password',
  },
};
```

### Add New Test Data
```javascript
const NEW_PRODUCT = {
  name: 'Red T-Shirt',
  price: '$15.99',
};

// Use in test
await productsPage.addProductToCart(NEW_PRODUCT.name);
```

## CI/CD Integration

### GitHub Actions
```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install
      - run: npm test
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: playwright-report
          path: reports/html/
```

### Jenkins
```groovy
pipeline {
  stages {
    stage('Install') {
      steps {
        sh 'npm install && npx playwright install'
      }
    }
    stage('Test') {
      steps {
        sh 'npm test'
      }
    }
    stage('Report') {
      steps {
        publishHTML([reportDir: 'reports/html', reportFiles: 'index.html'])
      }
    }
  }
}
```

## Test Retry

### Single Retry
```bash
npx playwright test --retries=1
```

### In playwright.config.js
```javascript
retries: process.env.CI ? 2 : 0,
```

## Verbose Output

```bash
# Debug logs
npx playwright test --debug

# Verbose output
npx playwright test --verbose

# Trace viewer
npx playwright show-trace trace.zip
```

## Performance Monitoring

### Test Duration
Check in HTML report or logs:
```
✓ TC_LOGIN_001 (850ms)
✓ TC_LOGIN_002 (620ms)
```

### Total Execution Time
```
30 passed (45s)
```

## Best Practices

1. Always check logs on failure
2. Use headless mode for CI/CD
3. Use headed mode for debugging
4. Keep test data updated
5. Review HTML report after run
6. Archive reports for auditing

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Tests timeout | Increase timeout in config.js |
| Selectors fail | Update selectors if UI changed |
| Login fails | Check SauceDemo is up |
| Report missing | Create reports directory |
| Browser crash | Update Playwright |

## Support Commands

```bash
# Check installed version
npx playwright --version

# Update Playwright
npm update @playwright/test

# Clear cache
rm -rf node_modules .cache

# Reinstall browsers
npx playwright install
```

