const BasePage = require('../base/BasePage');

class CheckoutCompletePage extends BasePage {
  // Selectors
  get completeHeader() { return '.complete-header'; }
  get completeMessage() { return '.complete-text'; }
  get orderConfirmationContainer() { return '.checkout_complete_container'; }
  get backHomeButton() { return '#back-to-products'; }
  get ponyExpress() { return '.pony_express'; }

  /**
   * Get complete header text
   */
  async getCompleteHeaderText() {
    return await this.getText(this.completeHeader);
  }

  /**
   * Get complete message text
   */
  async getCompleteMessageText() {
    return await this.getText(this.completeMessage);
  }

  /**
   * Verify checkout complete
   */
  async verifyCheckoutComplete() {
    this.logger.info('Verifying checkout complete');
    await this.WaitUtils.waitForElementVisible(
      this.page,
      this.completeHeader
    );
  }

  /**
   * Click back to home button
   */
  async clickBackToHome() {
    this.logger.info('Clicking back to home button');
    await this.click(this.backHomeButton);
  }

  /**
   * Verify order confirmation container visible
   */
  async isOrderConfirmationVisible() {
    return await this.isElementVisible(this.orderConfirmationContainer);
  }

  /**
   * Get current URL
   */
  async verifyCheckoutCompleteURL() {
    const url = await this.getCurrentURL();
    this.logger.info(`Current URL: ${url}`);
    return url.includes('checkout-complete');
  }
}

module.exports = CheckoutCompletePage;
