const BasePage = require('../base/BasePage');

class CheckoutPage extends BasePage {
  // Step 1 Selectors
  get firstNameInput() { return '#first-name'; }
  get lastNameInput() { return '#last-name'; }
  get postalCodeInput() { return '#postal-code'; }
  get continueButton() { return '#continue'; }
  get cancelButton() { return '#cancel'; }
  get errorMessage() { return '[data-test="error"]'; }
  
  // Step 2 Selectors
  get finishButton() { return '#finish'; }
  get itemTotalLabel() { return '[data-test="subtotal-label"]'; }
  get taxLabel() { return '[data-test="tax-label"]'; }
  get totalLabel() { return '[data-test="total-label"]'; }
  get orderSummary() { return '.summary_info'; }

  /**
   * Fill checkout form step 1
   */
  async fillCheckoutFormStepOne(firstName, lastName, postalCode) {
    this.logger.info('Filling checkout form - Step 1');
    await this.fill(this.firstNameInput, firstName);
    await this.fill(this.lastNameInput, lastName);
    await this.fill(this.postalCodeInput, postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinueButton() {
    this.logger.info('Clicking continue button');
    await this.click(this.continueButton);
  }

  /**
   * Fill and continue checkout
   */
  async fillAndContinueCheckout(firstName, lastName, postalCode) {
    this.logger.info('Filling and continuing checkout');
    await this.fillCheckoutFormStepOne(firstName, lastName, postalCode);
    await this.clickContinueButton();
  }

  /**
   * Click finish button
   */
  async clickFinishButton() {
    this.logger.info('Clicking finish button');
    await this.click(this.finishButton);
  }

  /**
   * Get error message
   */
  async getErrorMessage() {
    await this.WaitUtils.waitForElementVisible(this.page, this.errorMessage);
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed() {
    return await this.isElementVisible(this.errorMessage);
  }

  /**
   * Verify checkout page step 1 loaded
   */
  async verifyCheckoutStepOneLoaded() {
    this.logger.info('Verifying checkout step 1 loaded');
    await this.WaitUtils.waitForElementVisible(this.page, this.firstNameInput);
  }

  /**
   * Verify checkout page step 2 loaded
   */
  async verifyCheckoutStepTwoLoaded() {
    this.logger.info('Verifying checkout step 2 loaded');
    await this.WaitUtils.waitForElementVisible(this.page, this.finishButton);
  }

  /**
   * Get order summary
   */
  async getOrderSummary() {
    const subtotalText = await this.getText(this.itemTotalLabel);
    const taxText = await this.getText(this.taxLabel);
    const totalText = await this.getText(this.totalLabel);
    
    return {
      subtotal: parseFloat(subtotalText.replace(/[^0-9.]/g, '')),
      tax: parseFloat(taxText.replace(/[^0-9.]/g, '')),
      total: parseFloat(totalText.replace(/[^0-9.]/g, ''))
    };
  }

  /**
   * Cancel checkout
   */
  async cancelCheckout() {
    this.logger.info('Cancelling checkout');
    await this.click(this.cancelButton);
  }
}

module.exports = CheckoutPage;
