const { expect } = require('@playwright/test');

class AssertUtils {
  /**
   * Assert element is visible
   */
  static async assertElementVisible(locator, message = '') {
    await expect(locator).toBeVisible({ timeout: 10000 });
  }

  /**
   * Assert element is hidden
   */
  static async assertElementHidden(locator, message = '') {
    await expect(locator).toBeHidden();
  }

  /**
   * Assert element has text
   */
  static async assertElementHasText(locator, text) {
    await expect(locator).toContainText(text);
  }

  /**
   * Assert element has exact text
   */
  static async assertElementHasExactText(locator, text) {
    await expect(locator).toHaveText(text);
  }

  /**
   * Assert element is enabled
   */
  static async assertElementEnabled(locator) {
    await expect(locator).toBeEnabled();
  }

  /**
   * Assert element is disabled
   */
  static async assertElementDisabled(locator) {
    await expect(locator).toBeDisabled();
  }

  /**
   * Assert URL matches
   */
  static async assertURLMatches(page, urlPattern) {
    expect(page.url()).toMatch(urlPattern);
  }

  /**
   * Assert element count
   */
  static async assertElementCount(locator, count) {
    await expect(locator).toHaveCount(count);
  }

  /**
   * Assert element has attribute
   */
  static async assertElementHasAttribute(locator, attribute, value) {
    await expect(locator).toHaveAttribute(attribute, value);
  }

  /**
   * Assert element is checked
   */
  static async assertElementChecked(locator) {
    await expect(locator).toBeChecked();
  }

  /**
   * Assert element is not checked
   */
  static async assertElementNotChecked(locator) {
    const isChecked = await locator.isChecked();
    expect(isChecked).toBe(false);
  }
}

module.exports = AssertUtils;
