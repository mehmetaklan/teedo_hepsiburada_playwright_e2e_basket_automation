import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { MAIL_PAGE_SELECTORS } from '../config/constants';

export class MailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Mail kutusuna email adresini gir
   */
  async enterEmail(email: string) {
    try {
      const mailInput = this.page.getByRole('textbox', { name: 'E-posta adresiniz' });
      await mailInput.waitFor({ state: 'visible', timeout: 5000 });
      await mailInput.fill(email);
    } catch (error) {
      throw new Error(`Failed to enter email in mail page. Error: ${error}`);
    }
  }
}
