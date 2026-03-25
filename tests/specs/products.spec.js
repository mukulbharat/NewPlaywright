const { test, expect } = require('@playwright/test');
const LoginPage = require('../../src/pages/LoginPage');
const ProductsPage = require('../../src/pages/ProductsPage');
const logger = require('../../src/utils/logger');
const { VALID_USERS, PRODUCTS, SORT_OPTIONS } = require('../data/testData');

// Test Group: Products Tests
test.describe('PRODUCTS PAGE TESTS', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    await page.waitForURL(/inventory/);
  });

  // TC_PROD_001: Verify products page loads with all items
  test('TC_PROD_001 - Verify products page loads with all items', async ({ page }) => {
    logger.info('Executing TC_PROD_001');
    const productsPage = new ProductsPage(page);
    
    await productsPage.verifyProductsPageLoaded();
    const productCount = await productsPage.getProductCount();
    
    expect(productCount).toBe(6);
    logger.info('TC_PROD_001 PASSED');
  });

  // TC_PROD_002: Sort products by name A to Z
  test('TC_PROD_002 - Sort products by name A to Z', async ({ page }) => {
    logger.info('Executing TC_PROD_002');
    const productsPage = new ProductsPage(page);
    
    await productsPage.sortProducts('az');
    const productNames = await productsPage.getAllProductNames();
    const sorted = [...productNames].sort();
    
    expect(productNames).toEqual(sorted);
    logger.info('TC_PROD_002 PASSED');
  });

  // TC_PROD_003: Sort products by name Z to A
  test('TC_PROD_003 - Sort products by name Z to A', async ({ page }) => {
    logger.info('Executing TC_PROD_003');
    const productsPage = new ProductsPage(page);
    
    await productsPage.sortProducts('za');
    const productNames = await productsPage.getAllProductNames();
    const sorted = [...productNames].sort().reverse();
    
    expect(productNames).toEqual(sorted);
    logger.info('TC_PROD_003 PASSED');
  });

  // TC_PROD_004: Sort products by price low to high
  test('TC_PROD_004 - Sort products by price low to high', async ({ page }) => {
    logger.info('Executing TC_PROD_004');
    const productsPage = new ProductsPage(page);
    
    await productsPage.sortProducts('lohi');
    const prices = [];
    const items = await page.locator('.inventory_item').all();
    
    for (const item of items) {
      const priceText = await item.locator('.inventory_item_price').textContent();
      prices.push(parseFloat(priceText.replace('$', '')));
    }
    
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
    logger.info('TC_PROD_004 PASSED');
  });

  // TC_PROD_005: Sort products by price high to low
  test('TC_PROD_005 - Sort products by price high to low', async ({ page }) => {
    logger.info('Executing TC_PROD_005');
    const productsPage = new ProductsPage(page);
    
    await productsPage.sortProducts('hilo');
    const prices = [];
    const items = await page.locator('.inventory_item').all();
    
    for (const item of items) {
      const priceText = await item.locator('.inventory_item_price').textContent();
      prices.push(parseFloat(priceText.replace('$', '')));
    }
    
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
    logger.info('TC_PROD_005 PASSED');
  });

  // TC_PROD_006: Add single product to cart
  test('TC_PROD_006 - Add single product to cart', async ({ page }) => {
    logger.info('Executing TC_PROD_006');
    const productsPage = new ProductsPage(page);
    
    await productsPage.addProductToCart(PRODUCTS.backpack);
    const cartCount = await productsPage.getCartItemCount();
    
    expect(cartCount).toBe(1);
    logger.info('TC_PROD_006 PASSED');
  });

  // TC_PROD_007: Add multiple products to cart
  test('TC_PROD_007 - Add multiple products to cart', async ({ page }) => {
    logger.info('Executing TC_PROD_007');
    const productsPage = new ProductsPage(page);
    
    await productsPage.addProductToCart(PRODUCTS.backpack);
    await productsPage.addProductToCart(PRODUCTS.bikeLight);
    await productsPage.addProductToCart(PRODUCTS.jacket);
    const cartCount = await productsPage.getCartItemCount();
    
    expect(cartCount).toBe(3);
    logger.info('TC_PROD_007 PASSED');
  });

  // TC_PROD_008: Remove product from cart
  test('TC_PROD_008 - Remove product from cart', async ({ page }) => {
    logger.info('Executing TC_PROD_008');
    const productsPage = new ProductsPage(page);
    
    await productsPage.addProductToCart(PRODUCTS.backpack);
    expect(await productsPage.getCartItemCount()).toBe(1);
    
    await productsPage.removeProductFromCart(PRODUCTS.backpack);
    const cartCount = await productsPage.getCartItemCount();
    
    expect(cartCount).toBe(0);
    logger.info('TC_PROD_008 PASSED');
  });
});
