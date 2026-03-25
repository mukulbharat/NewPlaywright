const BasePage = require('../base/BasePage');

class LoginPage extends BasePage {
  // Selectors
  get usernameInput() { return '#user-name'; }
  get passwordInput() { return '#password'; }
  get loginButton() { return '#login-button'; }
  get errorMessage() { return '[data-test="error"]'; }
  get appLogo() { return '.login_logo'; }
  get loginForm() { return '#login_button_container'; }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    this.logger.info('Navigating to login page');
    await this.page.goto('/');
    await this.WaitUtils.waitForElementVisible(this.page, this.loginForm);
  }

  /**
   * Enter username
   */
  async enterUsername(username) {
    this.logger.info(`Entering username: ${username}`);
    await this.fill(this.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password) {
    this.logger.info('Entering password');
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    this.logger.info('Clicking login button');
    await this.click(this.loginButton);
  }

  /**
   * Login with credentials
   */
  async login(username, password) {
    this.logger.info(`Attempting login with username: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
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
   * Verify login page loaded
   */
  async verifyLoginPageLoaded() {
    this.logger.info('Verifying login page loaded');
    await this.AssertUtils.assertElementVisible(
      this.page.locator(this.loginForm)
    );
  }

  /**
   * Clear login form
   */
  async clearLoginForm() {
    this.logger.info('Clearing login form');
    await this.page.fill(this.usernameInput, '');
    await this.page.fill(this.passwordInput, '');
  }
}

module.exports = LoginPage;
