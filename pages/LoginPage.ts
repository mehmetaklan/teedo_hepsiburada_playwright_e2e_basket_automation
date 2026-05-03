import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { LOGIN_PAGE_SELECTORS } from '../config/constants';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Üye olmadan devam et butonuna tıkla
   */
  async continueWithoutLogin() {
    try {
      const continueButton = this.page.getByRole('button', { name: /Üye olmadan devam/ });
      await continueButton.waitFor({ state: 'visible' });
      
      // Tıkla ve sayfa yüklenmesini bekle
      await Promise.all([
        continueButton.click(),
        this.page.waitForLoadState('domcontentloaded').catch(() => null),
      ]);
      
      await this.page.waitForTimeout(7000);
    } catch (error) {
      throw new Error(`Failed to continue without login. Error: ${error}`);
    }
  }

  /**
   * Email adresini gir
   */
  async enterEmail(email: string) {
    await this.fillInput(LOGIN_PAGE_SELECTORS.emailInput, email);
  }

  async waitPage() {
    try {
      // Sayfa yüklenmesini bekle
      await this.page.waitForLoadState('domcontentloaded').catch(() => null);
      await this.page.waitForTimeout(5000);
    } catch (error) {
      throw new Error(`Failed to wait for login page load. Error: ${error}`);
    }
  }
  
}
