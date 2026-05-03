import { Page } from '@playwright/test';
import { TIMEOUTS } from '../config/constants';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Belirtilen selector ile element bul ve gözle
   */
  async waitForElement(selector: string, timeout: number = TIMEOUTS.medium) {
    try {
      let locator;
      
      if (selector.startsWith('xpath=')) {
        locator = this.page.locator(selector.replace('xpath=', ''));
      } else if (selector.startsWith('text=')) {
        locator = this.page.getByText(selector.replace('text=', ''), { exact: true });
      } else if (selector.startsWith('id=')) {
        locator = this.page.locator(`#${selector.replace('id=', '')}`);
      } else {
        locator = this.page.locator(selector);
      }
      
      await locator.waitFor({ state: 'visible', timeout });
      return locator;
    } catch (error) {
      throw new Error(`Element not found: ${selector}. Error: ${error}`);
    }
  }

  /**
   * Belirtilen selector'ü tıkla
   */
  async clickElement(selector: string, timeout: number = TIMEOUTS.long) {
    try {
      const locator = await this.waitForElement(selector, timeout);
      await locator.click();
    } catch (error) {
      throw new Error(`Failed to click element: ${selector}. Error: ${error}`);
    }
  }

  /**
   * Input'a text gir
   */
  async fillInput(selector: string, text: string, timeout: number = TIMEOUTS.long) {
    try {
      const locator = await this.waitForElement(selector, timeout);
      await locator.fill(text);
    } catch (error) {
      throw new Error(`Failed to fill input: ${selector}. Error: ${error}`);
    }
  }

  /**
   * Element'in text'ini al
   */
  async getElementText(selector: string, timeout: number = TIMEOUTS.medium): Promise<string> {
    try {
      const locator = await this.waitForElement(selector, timeout);
      const text = await locator.innerText();
      return text.trim();
    } catch (error) {
      throw new Error(`Failed to get element text: ${selector}. Error: ${error}`);
    }
  }

  /**
   * Sayfanın yüklenmesini bekle
   */
  async waitForPageLoad() {
    try {
      await this.page.waitForLoadState('domcontentloaded');
    } catch (error) {
      throw new Error(`Page failed to load. Error: ${error}`);
    }
  }

  /**
   * Cookie consent'i kabul et (varsa)
   */
  async acceptCookies() {
    try {
      const cookieButton = this.page.getByText('Kabul Et', { exact: true });
      if (await cookieButton.isVisible({ timeout: 3000 })) {
        await cookieButton.click();
        await this.waitForPageLoad();
      }
    } catch (error) {
      // Cookie butonu yoksa devam et
      console.log('Cookie consent button not found, continuing...');
    }
  }

  /**
   * Sayfaya git
   */
  async goto(url: string) {
    try {
      await this.page.goto(url, { waitUntil: 'domcontentloaded' });
      await this.acceptCookies();
    } catch (error) {
      throw new Error(`Failed to navigate to ${url}. Error: ${error}`);
    }
  }
}
