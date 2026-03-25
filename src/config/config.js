module.exports = {
  baseURL: 'https://www.saucedemo.com/',
  timeout: 30000,
  implicitWait: 10000,
  screenshotPath: './reports/screenshots',
  
  // Browser Configuration
  browser: {
    headless: true,
    slowMo: 0,
    devtools: false,
  },

  // Retry Configuration
  retry: {
    count: 2,
    timeout: 5000,
  },

  // Logging
  logging: {
    enabled: true,
    path: './reports/logs',
    level: 'info', // info, warn, error, debug
  },

  // Environmental URLs
  urls: {
    inventory: '/inventory.html',
    cart: '/cart.html',
    checkout_step_one: '/checkout-step-one.html',
    checkout_step_two: '/checkout-step-two.html',
    checkout_complete: '/checkout-complete.html',
    logout: '/logout.html',
  }
};
