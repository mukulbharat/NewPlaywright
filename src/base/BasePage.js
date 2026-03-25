const WaitUtils = require('../utils/waitUtils');
const AssertUtils = require('../utils/assertUtils');
const logger = require('../utils/logger');
const config = require('../config/config');

class BasePage {
  constructor(page) {
    this.page = page;
    this.WaitUtils = WaitUtils;
    this.AssertUtils = AssertUtils;
    this.logger = logger;
    this.config = config;
  }

  /**
   * Navigate to a URL
   */
  async goto(url) {
    this.logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
    await WaitUtils.waitForNavigation(this.page);
  }

  /**
   * Click on element
   */
  async click(selector, options = {}) {
    this.logger.info(`Clicking on: ${selector}`);
    await this.WaitUtils.waitForElementVisible(this.page, selector);
    await this.page.click(selector, options);
  }

  /**
   * Fill input field
   */
  async fill(selector, value) {
    this.logger.info(`Filling ${selector} with value: ${value}`);
    await this.WaitUtils.waitForElementVisible(this.page, selector);
    await this.page.fill(selector, value);
  }

  /**
   * Get text from element
   */
  async getText(selector) {
    await this.WaitUtils.waitForElementVisible(this.page, selector);
    return await this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector) {
    try {
      await this.WaitUtils.waitForElementVisible(this.page, selector, 5000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait and get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentURL() {
    return this.page.url();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    const path = `${config.screenshotPath}/${name}-${Date.now()}.png`;
    this.logger.info(`Taking screenshot: ${path}`);
    await this.page.screenshot({ path });
  }

  /**
   * Handle alert/dialog
   */
  async handleDialog(action = 'accept') {
    this.page.once('dialog', async dialog => {
      this.logger.info(`Dialog detected: ${dialog.message()}`);
      if (action === 'accept') {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Reload page
   */
  async reload() {
    this.logger.info('Reloading page');
    await this.page.reload();
    await WaitUtils.waitForNavigation(this.page);
  }

  /**
   * Get page source
   */
  async getPageSource() {
    return await this.page.content();
  }
}

module.exports = BasePage;
