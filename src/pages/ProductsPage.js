const BasePage = require('../base/BasePage');

class ProductsPage extends BasePage {
  // Selectors
  get productContainer() { return '.inventory_container'; }
  get productList() { return '.inventory_list'; }
  get productItem() { return '.inventory_item'; }
  get productName() { return '.inventory_item_name'; }
  get productPrice() { return '.inventory_item_price'; }
  get addToCartButton() { return '[data-test^="add-to-cart"]'; }
  get removeButton() { return '[data-test^="remove"]'; }
  get sortDropdown() { return '[data-test="product_sort_container"]'; }
  get cartBadge() { return '.shopping_cart_badge'; }
  get cartLink() { return '.shopping_cart_link'; }
  get menuButton() { return '#react-burger-menu-btn'; }
  get logoutLink() { return '#logout_sidebar_link'; }
  get productsTitle() { return '.title'; }

  /**
   * Get product by name
   */
  getProductLocator(productName) {
    return this.page.locator(
      `text=${productName} >> xpath=ancestor::div[@class='inventory_item']`
    );
  }

  /**
   * Add product to cart
   */
  async addProductToCart(productName) {
    this.logger.info(`Adding product to cart: ${productName}`);
    const product = this.getProductLocator(productName);
    const addButton = product.locator('[data-test^="add-to-cart"]');
    await addButton.click();
  }

  /**
   * Remove product from cart
   */
  async removeProductFromCart(productName) {
    this.logger.info(`Removing product from cart: ${productName}`);
    const product = this.getProductLocator(productName);
    const removeButton = product.locator('[data-test^="remove"]');
    await removeButton.click();
  }

  /**
   * Get product price
   */
  async getProductPrice(productName) {
    const product = this.getProductLocator(productName);
    const priceText = await product.locator('.inventory_item_price').textContent();
    return parseFloat(priceText.replace('$', ''));
  }

  /**
   * Sort products
   */
  async sortProducts(sortOption) {
    this.logger.info(`Sorting by: ${sortOption}`);
    const selectDropdown = '[data-test="product_sort_container"]';
    await this.page.waitForSelector(selectDropdown, { visible: true, timeout: 5000 });

    // Try to find and click the select element
    const selectElement = await this.page.$('select');
    if (selectElement) {
      await this.page.selectOption('select', { label: sortOption });
    } else {
      // If no select element, try finding by attribute
      await this.page.selectOption('[data-test="product_sort_container"]', { label: sortOption });
    }

    await this.WaitUtils.sleep(1000); // Wait for sorting animation
  }

  /**
   * Get all product names
   */
  async getAllProductNames() {
    const products = await this.page.locator(this.productName).allTextContents();
    return products;
  }

  /**
   * Get cart item count
   */
  async getCartItemCount() {
    try {
      const badgeText = await this.getText(this.cartBadge);
      return parseInt(badgeText);
    } catch {
      return 0;
    }
  }

  /**
   * Click cart
   */
  async clickCart() {
    this.logger.info('Clicking cart');
    await this.click(this.cartLink);
  }

  /**
   * Open menu
   */
  async openMenu() {
    this.logger.info('Opening menu');
    await this.click(this.menuButton);
  }

  /**
   * Logout
   */
  async logout() {
    this.logger.info('Logging out');
    await this.openMenu();
    await this.click(this.logoutLink);
  }

  /**
   * Verify products page loaded
   */
  async verifyProductsPageLoaded() {
    this.logger.info('Verifying products page loaded');
    await this.WaitUtils.waitForElementVisible(this.page, this.productContainer);
  }

  /**
   * Verify product visible
   */
  async isProductVisible(productName) {
    const product = this.getProductLocator(productName);
    try {
      await product.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get number of products
   */
  async getProductCount() {
    const count = await this.page.locator(this.productItem).count();
    return count;
  }
}

module.exports = ProductsPage;
