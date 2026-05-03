// URLs
export const BASE_URL = "https://www.hepsiburada.com/";

// Selectors - HomePage
export const HOME_PAGE_SELECTORS = {
  productCard: '.productCard-module_productInfoRoot__mhVWq',
  productCardLink: '.productCard-module_productInfoRoot__mhVWq a',
  cookieAcceptButton: 'button:has-text("Kabul Et")',
  productTitle: '#product-title-1-undefined[tabindex="0"]'
};

// Selectors - ProductDetailPage
export const PRODUCT_DETAIL_SELECTORS = {
  productHeader: 'xpath=//h1[@data-test-id="title"]',
  addToCartButton: '[data-test-id="addToCart"]',
  basketLink: 'text=Sepetim',
  basketCounter: 'id="cartItemCount"',
  closeModalButton: '.checkoutui-Modal-iHhyy79iR28NvF33vKJb',
};

// Selectors - CheckoutPage
export const CHECKOUT_PAGE_SELECTORS = {
  cartProductName: '.product_name_2Klj3',
  completeOrderButton: 'text=Alışverişi Tamamla',
};

// Selectors - LoginPage
export const LOGIN_PAGE_SELECTORS = {
  continueWithoutLoginButton: 'button:has-text("Üye olmadan devam et")',
  emailInput: '#txtUserName',
};

// Selectors - MailPage
export const MAIL_PAGE_SELECTORS = {
  mailInput: 'text=E-posta adresiniz',
};

// Timeouts (milliseconds)
export const TIMEOUTS = {
  short: 1000,
  medium: 5000,
  long: 10000,
  pageLoad: 15000,
};

// Test Data
export const TEST_DATA = {
  testEmail: 'test@example.com',
};
