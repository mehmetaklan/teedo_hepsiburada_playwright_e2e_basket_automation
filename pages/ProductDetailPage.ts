import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { PRODUCT_DETAIL_SELECTORS, TIMEOUTS } from '../config/constants';

export class ProductDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Ürün detay sayfasından başlığı al
   */
  async getDetailTitle(): Promise<string> {
    return await this.getElementText(PRODUCT_DETAIL_SELECTORS.productHeader, TIMEOUTS.long);
  }

  /**
   * Sepete ekle butonuna tıkla
   */
  async clickAddToBasket() {
    try {
      const addToCartButton = await this.waitForElement(PRODUCT_DETAIL_SELECTORS.addToCartButton);
      
      // Tıkla
      await addToCartButton.click();
      
      // Network işlemini bekle (timeout ile)
      await this.page.waitForResponse(response => {
        return response.status() === 200 || response.status() === 201;
      }).catch(() => null);
      
      // İlk sayfa yüklenmesi bekle
      await this.page.waitForLoadState('domcontentloaded').catch(() => null);
      await this.page.waitForTimeout(5000);
      
      // İkinci sayfa yüklenmesi bekle (varsa)
      await this.page.waitForLoadState('domcontentloaded').catch(() => null);
      await this.page.waitForTimeout(10000);
    } catch (error) {
      throw new Error(`Failed to click add to basket button. Error: ${error}`);
    }
  }

async checkBasket() {
    return Number(await this.getElementText(PRODUCT_DETAIL_SELECTORS.basketCounter));
  }
  
async waitPage() {
    try {
      // İlk sayfa yüklenmesi bekle
      await this.page.waitForLoadState('domcontentloaded').catch(() => null);
      await this.page.waitForTimeout(5000);
    } catch (error) {
      throw new Error(`Failed to wait for page load. Error: ${error}`);
    } 
  }
      
  async clickcloseModal() {
    this.page.waitForTimeout(3000);
    try {
      const closeModalButton = await this.waitForElement(PRODUCT_DETAIL_SELECTORS.closeModalButton, TIMEOUTS.medium);
      await closeModalButton.click();
    } catch (error) {
      throw new Error(`Failed to click close modal button. Error: ${error}`);
    }
  }
    
  /**
   * Sepete git butonuna tıkla
   * 
   */
  async clickCheckout() {
    try {
      const basketLink = this.page.getByRole('link', { name: 'Sepetim' });
      await basketLink.waitFor({ state: 'visible', timeout: TIMEOUTS.medium });
      
      // Tıkla ve sayfa yüklenmesini bekle
      await Promise.all([
        basketLink.click(),
        this.page.waitForLoadState('domcontentloaded').catch(() => null),
      ]);
      
      await this.page.waitForTimeout(300);
    } catch (error) {
      throw new Error(`Failed to click checkout button. Error: ${error}`);
    }
  }
}
