const { test, expect } = require('@playwright/test');
const LoginPage = require('../../src/pages/LoginPage');
const ProductsPage = require('../../src/pages/ProductsPage');
const CartPage = require('../../src/pages/CartPage');
const logger = require('../../src/utils/logger');
const { VALID_USERS, PRODUCTS } = require('../data/testData');

// Test Group: Cart Tests
test.describe('CART TESTS', () => {

  // TC_CART_001: View empty cart
  test('TC_CART_001 - View empty cart', async ({ page }) => {
    logger.info('Executing TC_CART_001');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    await productsPage.clickCart();

    const cartPage = new CartPage(page);
    const itemCount = await cartPage.getCartItemsCount();

    expect(itemCount).toBe(0);
    logger.info('TC_CART_001 PASSED');
  });

  // TC_CART_002: View cart with items
  test('TC_CART_002 - View cart with items', async ({ page }) => {
    logger.info('Executing TC_CART_002');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    
    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    
    await productsPage.addProductToCart(PRODUCTS.backpack);
    await productsPage.addProductToCart(PRODUCTS.bikeLight);
    await productsPage.clickCart();
    
    const cartPage = new CartPage(page);
    const itemCount = await cartPage.getCartItemsCount();
    
    expect(itemCount).toBe(2);
    logger.info('TC_CART_002 PASSED');
  });

  // TC_CART_003: Remove item from cart page
  test('TC_CART_003 - Remove item from cart page', async ({ page }) => {
    logger.info('Executing TC_CART_003');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    
    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    await productsPage.addProductToCart(PRODUCTS.backpack);
    await productsPage.clickCart();
    
    const cartPage = new CartPage(page);
    await cartPage.removeItemFromCart(PRODUCTS.backpack);
    const itemCount = await cartPage.getCartItemsCount();
    
    expect(itemCount).toBe(0);
    logger.info('TC_CART_003 PASSED');
  });

  // TC_CART_004: Continue shopping from cart
  test('TC_CART_004 - Continue shopping from cart', async ({ page }) => {
    logger.info('Executing TC_CART_004');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    
    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    await productsPage.addProductToCart(PRODUCTS.backpack);
    await productsPage.clickCart();
    
    const cartPage = new CartPage(page);
    await cartPage.continueShopping();
    
    expect(page.url()).toContain('inventory');
    logger.info('TC_CART_004 PASSED');
  });

  // TC_CART_005: Verify cart persists after navigation
  test('TC_CART_005 - Verify cart persists after navigation', async ({ page }) => {
    logger.info('Executing TC_CART_005');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    await productsPage.addProductToCart(PRODUCTS.backpack);

    let cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe(1);

    // Navigate to cart
    await productsPage.clickCart();

    // Navigate back to products page
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.waitForLoadState('networkidle');

    // Verify cart still has the item
    cartCount = await productsPage.getCartItemCount();
    expect(cartCount).toBe(1);
    logger.info('TC_CART_005 PASSED');
  });

  // TC_CART_006: Verify cart total calculation
  test('TC_CART_006 - Verify cart total calculation', async ({ page }) => {
    logger.info('Executing TC_CART_006');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    
    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    
    await productsPage.addProductToCart(PRODUCTS.backpack);
    await productsPage.addProductToCart(PRODUCTS.bikeLight);
    await productsPage.addProductToCart(PRODUCTS.jacket);
    await productsPage.clickCart();
    
    const cartPage = new CartPage(page);
    const total = await cartPage.calculateCartTotal();
    
    expect(total).toBeGreaterThan(0);
    logger.info(`TC_CART_006 - Total: ${total}`);
    logger.info('TC_CART_006 PASSED');
  });

  // TC_CART_007: Remove all items from cart
  test('TC_CART_007 - Remove all items from cart', async ({ page }) => {
    logger.info('Executing TC_CART_007');
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);

    await productsPage.addProductToCart(PRODUCTS.backpack);
    await productsPage.addProductToCart(PRODUCTS.bikeLight);
    await productsPage.clickCart();

    const cartPage = new CartPage(page);
    await cartPage.removeItemFromCart(PRODUCTS.backpack);
    await cartPage.removeItemFromCart(PRODUCTS.bikeLight);

    const itemCount = await cartPage.getCartItemsCount();
    expect(itemCount).toBe(0);
    logger.info('TC_CART_007 PASSED');
  });
});
