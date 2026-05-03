import { test as base, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { MailPage } from '../pages/MailPage';
import { BASE_URL } from '../config/constants';

/**
 * Tüm page objects'leri içeren custom fixture
 */
type PageObjectFixture = {
  homePage: HomePage;
  productDetailPage: ProductDetailPage;
  checkoutPage: CheckoutPage;
  loginPage: LoginPage;
  mailPage: MailPage;
  navigateToHome: () => Promise<void>;
};

export const test = base.extend<PageObjectFixture>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  productDetailPage: async ({ page }, use) => {
    const productDetailPage = new ProductDetailPage(page);
    await use(productDetailPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  mailPage: async ({ page }, use) => {
    const mailPage = new MailPage(page);
    await use(mailPage);
  },

  navigateToHome: async ({ page }, use) => {
    const navigateToHome = async () => {
      // Sayfaya direkt git
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      
      // Cookie consent'i kabul et
      const cookieButton = page.getByText('Kabul Et', { exact: true });
      try {
        if (await cookieButton.isVisible({ timeout: 3000 })) {
          await cookieButton.click();
          
          // Cookie onaylandıktan sonra sayfa reload beklenir
          await page.waitForLoadState('domcontentloaded');
          await page.waitForTimeout(500);
        }
      } catch {
        // Cookie button yoksa devam et
      }
    };
    await use(navigateToHome);
  },
});

export { expect } from '@playwright/test';
