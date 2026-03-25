// User Credentials
const VALID_USERS = {
  standardUser: {
    username: 'standard_user',
    password: 'secret_sauce',
    fullName: 'John Doe',
  },
  performanceGlitchUser: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    fullName: 'Performance User',
  },
};

const INVALID_USERS = {
  lockedOutUser: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalidUsername: {
    username: 'invalid_user',
    password: 'secret_sauce',
  },
  invalidPassword: {
    username: 'standard_user',
    password: 'wrong_password',
  },
};

const CHECKOUT_DATA = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345',
  invalidPostalCode: 'ABC',
};

const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  jacket: 'Sauce Labs Fleece Jacket',
};

const SORT_OPTIONS = {
  nameAZ: 'Name (A to Z)',
  nameZA: 'Name (Z to A)',
  priceLowHigh: 'Price (low to high)',
  priceHighLow: 'Price (high to low)',
};

module.exports = {
  VALID_USERS,
  INVALID_USERS,
  CHECKOUT_DATA,
  PRODUCTS,
  SORT_OPTIONS,
};
