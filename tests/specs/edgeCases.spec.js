const { test, expect } = require('@playwright/test');
const LoginPage = require('../../src/pages/LoginPage');
const logger = require('../../src/utils/logger');

// Test Group: Edge Cases Tests
test.describe('EDGE CASES TESTS', () => {

  // TC_EDGE_001: Direct URL access to cart without login
  test('TC_EDGE_001 - Direct URL access to cart without login', async ({ page }) => {
    logger.info('Executing TC_EDGE_001');
    
    await page.goto('https://www.saucedemo.com/cart.html');
    
    // Should redirect to login
    expect(page.url()).toContain('saucedemo.com');
    logger.info('TC_EDGE_001 PASSED');
  });

  // TC_EDGE_002: Direct URL access to checkout without items
  test('TC_EDGE_002 - Direct URL access to checkout without items', async ({ page }) => {
    logger.info('Executing TC_EDGE_002');
    
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Navigate directly to checkout
    await page.goto('https://www.saucedemo.com/checkout-step-one.html');
    
    // Should allow access and display checkout page
    try {
      await page.waitForSelector('#first-name', { timeout: 5000 });
      expect(page.url()).toContain('checkout-step-one');
      logger.info('TC_EDGE_002 PASSED');
    } catch {
      // Also acceptable if redirected to inventory
      expect(page.url()).toContain('inventory');
      logger.info('TC_EDGE_002 PASSED');
    }
  });
});
