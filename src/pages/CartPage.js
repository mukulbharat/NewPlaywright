const BasePage = require('../base/BasePage');

class CartPage extends BasePage {
  // Selectors
  get cartContainer() { return '.cart_list'; }
  get cartItem() { return '.cart_item'; }
  get cartItemName() { return '.inventory_item_name'; }
  get cartItemPrice() { return '.inventory_item_price'; }
  get removeButton() { return '[data-test^="remove"]'; }
  get continueShoppingButton() { return '#continue-shopping'; }
  get checkoutButton() { return '#checkout'; }
  get cartEmptyMessage() { return '.cart_list_empty'; }
  get cartQuantity() { return '.cart_quantity'; }

  /**
   * Get cart item by name
   */
  getCartItemLocator(itemName) {
    return this.page.locator(
      `text=${itemName} >> xpath=ancestor::div[@class='cart_item']`
    );
  }

  /**
   * Remove item from cart
   */
  async removeItemFromCart(itemName) {
    this.logger.info(`Removing item from cart: ${itemName}`);
    const item = this.getCartItemLocator(itemName);
    const removeButton = item.locator('[data-test^="remove"]');
    await removeButton.click();
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount() {
    const items = await this.page.locator(this.cartItem).count();
    return items;
  }

  /**
   * Get cart item price
   */
  async getCartItemPrice(itemName) {
    const item = this.getCartItemLocator(itemName);
    const priceText = await item.locator(this.cartItemPrice).textContent();
    return parseFloat(priceText.replace('$', ''));
  }

  /**
   * Continue shopping
   */
  async continueShopping() {
    this.logger.info('Clicking continue shopping button');
    await this.WaitUtils.waitForElementVisible(this.page, this.continueShoppingButton);
    await this.click(this.continueShoppingButton);
    await this.WaitUtils.waitForNavigation(this.page);
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout() {
    this.logger.info('Proceeding to checkout');
    await this.click(this.checkoutButton);
  }

  /**
   * Verify cart page loaded
   */
  async verifyCartPageLoaded() {
    this.logger.info('Verifying cart page loaded');
    await this.WaitUtils.waitForElementVisible(this.page, this.checkoutButton);
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty() {
    this.logger.info('Verifying cart is empty');
    const isEmpty = await this.isElementVisible(this.cartEmptyMessage);
    return isEmpty;
  }

  /**
   * Calculate total price
   */
  async calculateCartTotal() {
    const items = await this.page.locator(this.cartItem).all();
    let total = 0;
    for (const item of items) {
      const priceText = await item.locator(this.cartItemPrice).textContent();
      total += parseFloat(priceText.replace('$', ''));
    }
    return total;
  }

  /**
   * Verify item in cart
   */
  async isItemInCart(itemName) {
    const item = this.getCartItemLocator(itemName);
    try {
      await item.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = CartPage;
