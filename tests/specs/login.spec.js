const { test, expect } = require('@playwright/test');
const LoginPage = require('../../src/pages/LoginPage');
const logger = require('../../src/utils/logger');
const { VALID_USERS, INVALID_USERS } = require('../data/testData');

// Test Group: Login Tests
test.describe('LOGIN TESTS', () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
  });

  // TC_LOGIN_001: Valid login with standard user
  test('TC_LOGIN_001 - Valid login with standard user', async ({ page }) => {
    logger.info('Executing TC_LOGIN_001');
    const loginPage = new LoginPage(page);
    
    await loginPage.login(VALID_USERS.standardUser.username, VALID_USERS.standardUser.password);
    await page.waitForURL(/inventory/);
    
    expect(page.url()).toContain('inventory');
    logger.info('TC_LOGIN_001 PASSED');
  });

  // TC_LOGIN_002: Login with empty username
  test('TC_LOGIN_002 - Login with empty username', async ({ page }) => {
    logger.info('Executing TC_LOGIN_002');
    const loginPage = new LoginPage(page);
    
    await loginPage.enterPassword(VALID_USERS.standardUser.password);
    await loginPage.clickLoginButton();
    
    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username is required');
    logger.info('TC_LOGIN_002 PASSED');
  });

  // TC_LOGIN_003: Login with empty password
  test('TC_LOGIN_003 - Login with empty password', async ({ page }) => {
    logger.info('Executing TC_LOGIN_003');
    const loginPage = new LoginPage(page);
    
    await loginPage.enterUsername(VALID_USERS.standardUser.username);
    await loginPage.clickLoginButton();
    
    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Password is required');
    logger.info('TC_LOGIN_003 PASSED');
  });

  // TC_LOGIN_004: Login with empty credentials
  test('TC_LOGIN_004 - Login with empty credentials', async ({ page }) => {
    logger.info('Executing TC_LOGIN_004');
    const loginPage = new LoginPage(page);
    
    await loginPage.clickLoginButton();
    
    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Username is required');
    logger.info('TC_LOGIN_004 PASSED');
  });

  // TC_LOGIN_005: Login with locked out user
  test('TC_LOGIN_005 - Login with locked out user', async ({ page }) => {
    logger.info('Executing TC_LOGIN_005');
    const loginPage = new LoginPage(page);
    
    await loginPage.login(INVALID_USERS.lockedOutUser.username, INVALID_USERS.lockedOutUser.password);
    
    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('locked out');
    logger.info('TC_LOGIN_005 PASSED');
  });

  // TC_LOGIN_006: Login with invalid password
  test('TC_LOGIN_006 - Login with invalid password', async ({ page }) => {
    logger.info('Executing TC_LOGIN_006');
    const loginPage = new LoginPage(page);
    
    await loginPage.login(VALID_USERS.standardUser.username, INVALID_USERS.invalidPassword.password);
    
    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('username and password');
    logger.info('TC_LOGIN_006 PASSED');
  });

  // TC_LOGIN_007: Valid login with performance glitch user
  test('TC_LOGIN_007 - Valid login with performance glitch user', async ({ page }) => {
    logger.info('Executing TC_LOGIN_007');
    const loginPage = new LoginPage(page);
    
    await loginPage.login(VALID_USERS.performanceGlitchUser.username, VALID_USERS.performanceGlitchUser.password);
    await page.waitForURL(/inventory/);
    
    expect(page.url()).toContain('inventory');
    logger.info('TC_LOGIN_007 PASSED');
  });
});
