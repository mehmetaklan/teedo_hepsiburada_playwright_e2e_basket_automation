import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CHECKOUT_PAGE_SELECTORS } from '../config/constants';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Sepetteki ürün adını al
   */
  async getCartProductName(): Promise<string> {
    return await this.getElementText(CHECKOUT_PAGE_SELECTORS.cartProductName);
  }

  /**
   * Alışverişi tamamla butonuna tıkla
   */
  async proceedToCheckout() {
    try {
      const completeButton = this.page.getByRole('button', { name: 'Alışverişi Tamamla' });
      await completeButton.waitFor({ state: 'visible' });
      
      // Tıkla ve sayfa yüklenmesini bekle
      await Promise.all([
        completeButton.click(),
        this.page.waitForLoadState('domcontentloaded').catch(() => null),
      ]);
      
      await this.page.waitForTimeout(300);
    } catch (error) {
      throw new Error(`Failed to proceed to checkout. Error: ${error}`);
    }
  }
}
