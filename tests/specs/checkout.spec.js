const { test, expect } = require('@playwright/test');
const LoginPage = require('../../src/pages/LoginPage');
const ProductsPage = require('../../src/pages/ProductsPage');
const CartPage = require('../../src/pages/CartPage');
const CheckoutPage = require('../../src/pages/CheckoutPage');
const CheckoutCompletePage = require('../../src/pages/CheckoutCompletePage');
const logger = require('../../src/utils/logger');
const { VALID_USERS, PRODUCTS, CHECKOUT_DATA } = require('../data/testData');

// Helper function: Login and add items to cart
async function loginAndAddItems(page, products = [PRODUCTS.backpack, PRODUCTS.bikeLight]) {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
  
  const productsPage = new ProductsPage(page);
  for (const product of products) {
    await productsPage.addProductToCart(product);
  }
  
  await productsPage.clickCart();
}

// Test Group: Checkout Tests
test.describe('CHECKOUT TESTS', () => {

  // TC_CHECKOUT_001: Complete successful checkout
  test('TC_CHECKOUT_001 - Complete successful checkout', async ({ page }) => {
    logger.info('Executing TC_CHECKOUT_001');
    
    await loginAndAddItems(page);
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.verifyCheckoutStepOneLoaded();
    await checkoutPage.fillAndContinueCheckout(
      CHECKOUT_DATA.firstName,
      CHECKOUT_DATA.lastName,
      CHECKOUT_DATA.postalCode
    );
    
    await checkoutPage.verifyCheckoutStepTwoLoaded();
    await checkoutPage.clickFinishButton();
    
    const completePage = new CheckoutCompletePage(page);
    await completePage.verifyCheckoutComplete();
    
    logger.info('TC_CHECKOUT_001 PASSED');
  });

  // TC_CHECKOUT_002: Checkout with missing first name
  test('TC_CHECKOUT_002 - Checkout with missing first name', async ({ page }) => {
    logger.info('Executing TC_CHECKOUT_002');
    
    await loginAndAddItems(page);
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.verifyCheckoutStepOneLoaded();
    await checkoutPage.fillAndContinueCheckout(
      '',
      CHECKOUT_DATA.lastName,
      CHECKOUT_DATA.postalCode
    );
    
    expect(await checkoutPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain('First Name is required');
    
    logger.info('TC_CHECKOUT_002 PASSED');
  });

  // TC_CHECKOUT_003: Checkout with missing last name
  test('TC_CHECKOUT_003 - Checkout with missing last name', async ({ page }) => {
    logger.info('Executing TC_CHECKOUT_003');
    
    await loginAndAddItems(page);
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.verifyCheckoutStepOneLoaded();
    await checkoutPage.fillAndContinueCheckout(
      CHECKOUT_DATA.firstName,
      '',
      CHECKOUT_DATA.postalCode
    );
    
    expect(await checkoutPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain('Last Name is required');
    
    logger.info('TC_CHECKOUT_003 PASSED');
  });

  // TC_CHECKOUT_004: Checkout with missing postal code
  test('TC_CHECKOUT_004 - Checkout with missing postal code', async ({ page }) => {
    logger.info('Executing TC_CHECKOUT_004');
    
    await loginAndAddItems(page);
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.verifyCheckoutStepOneLoaded();
    await checkoutPage.fillAndContinueCheckout(
      CHECKOUT_DATA.firstName,
      CHECKOUT_DATA.lastName,
      ''
    );
    
    expect(await checkoutPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await checkoutPage.getErrorMessage();
    expect(errorMsg).toContain('Postal Code is required');
    
    logger.info('TC_CHECKOUT_004 PASSED');
  });

  // TC_CHECKOUT_005: Cancel checkout and return to cart
  test('TC_CHECKOUT_005 - Cancel checkout and return to cart', async ({ page }) => {
    logger.info('Executing TC_CHECKOUT_005');
    
    await loginAndAddItems(page);
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.verifyCheckoutStepOneLoaded();
    await checkoutPage.cancelCheckout();
    
    expect(page.url()).toContain('cart');
    
    logger.info('TC_CHECKOUT_005 PASSED');
  });

  // TC_CHECKOUT_006: Verify order summary on step 2
  test('TC_CHECKOUT_006 - Verify order summary on step 2', async ({ page }) => {
    logger.info('Executing TC_CHECKOUT_006');
    
    await loginAndAddItems(page);
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillAndContinueCheckout(
      CHECKOUT_DATA.firstName,
      CHECKOUT_DATA.lastName,
      CHECKOUT_DATA.postalCode
    );
    
    await checkoutPage.verifyCheckoutStepTwoLoaded();
    const summary = await checkoutPage.getOrderSummary();
    
    expect(summary.subtotal).toBeGreaterThan(0);
    expect(summary.tax).toBeGreaterThanOrEqual(0);
    expect(summary.total).toBeGreaterThan(0);
    expect(summary.total).toBe(summary.subtotal + summary.tax);
    
    logger.info(`TC_CHECKOUT_006 - Summary: ${JSON.stringify(summary)}`);
    logger.info('TC_CHECKOUT_006 PASSED');
  });
});
