const config = require('../config/config');

class WaitUtils {
  /**
   * Wait for element to be visible
   */
  static async waitForElementVisible(page, selector, timeout = config.timeout) {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   */
  static async waitForElementHidden(page, selector, timeout = config.timeout) {
    await page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  /**
   * Wait for navigation
   */
  static async waitForNavigation(page, timeout = config.navigationTimeout) {
    await page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Wait for URL
   */
  static async waitForURL(page, urlPattern, timeout = config.timeout) {
    await page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Wait for element to be enabled
   */
  static async waitForElementEnabled(page, selector, timeout = config.timeout) {
    await page.waitForFunction(
      (sel) => !document.querySelector(sel).disabled,
      selector,
      { timeout }
    );
  }

  /**
   * Wait for text to appear
   */
  static async waitForText(page, selector, text, timeout = config.timeout) {
    await page.waitForFunction(
      ({ sel, txt }) => document.querySelector(sel)?.textContent.includes(txt),
      { sel: selector, txt: text },
      { timeout }
    );
  }

  /**
   * Wait for specific timeout
   */
  static async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = WaitUtils;
