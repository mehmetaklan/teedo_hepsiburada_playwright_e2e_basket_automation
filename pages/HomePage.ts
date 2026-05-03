import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HOME_PAGE_SELECTORS } from '../config/constants';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Ana sayfadaki ürün başlığını al
   */
  async getDetailTitle(): Promise<string> {
    try {
      const productCard = this.page.locator(HOME_PAGE_SELECTORS.productCard).first();
      await productCard.waitFor({ state: 'visible' });
      
      const title = await productCard.innerText();
      return title.trim();
    } catch (error) {
      throw new Error(`Failed to get product title from homepage. Error: ${error}`);
    }
  }

  /**
   * Ürün kartına scroll yap
   */
  async scrollToProduct() {
    try {
      const productCard = this.page.locator(HOME_PAGE_SELECTORS.productCard).first();
      await productCard.waitFor({ state: 'visible', timeout: 5000 });
      
      // Scroll işlemini yap
      await productCard.scrollIntoViewIfNeeded();
      
      // Scroll animation tamamlansın
      await this.page.waitForTimeout(1000);
    } catch (error) {
      throw new Error(`Failed to scroll to product. Error: ${error}`);
    }
  }

  /**
   * Ürüne tıkla
   */
  async clickProduct() {
    try {
      const productLink = this.page.locator(HOME_PAGE_SELECTORS.productCardLink).first();
      await productLink.waitFor({ state: 'visible' });
      
      // Ürüne tıkla (popup açılacak)
      await productLink.click();
    } catch (error) {
      throw new Error(`Failed to click product. Error: ${error}`);
    }
  }
}
