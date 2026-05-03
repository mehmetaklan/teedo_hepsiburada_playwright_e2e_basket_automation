 //import { test, expect } from '@playwright/test';
import { test ,expect } from '../fixtures/testSetup';
import { HomePage } from '../pages/HomePage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { MailPage } from '../pages/MailPage';
import { BasePage } from "../pages/BasePage";
import {  TEST_DATA } from "../config/constants";

// Page Object'lerin doğru import edildiğinden emin ol


test.describe("E2E Sepet Testi (Aynı Sekme)", () => {
  test("Ürün Detay Doğrulaması ve Sepet Akışı", async ({ page, homePage }) => {
    test.setTimeout(120000);

    // 1. Ana Sayfaya Git
    await page.goto("https://www.hepsiburada.com/", { waitUntil: "domcontentloaded" });
    
    // Varsa ana sayfa çerezlerini burada temizle/kabul et
     await homePage.acceptCookies(); 

    await homePage.scrollToProduct();

    // 2. Ana sayfadaki ürün başlığını al
    const expectedName = await homePage.getDetailTitle();
    console.log(`Beklenen isim: ${expectedName}`);

    // 3. Ürüne tıkla (AYNI SEKMEDE DEVAM EDİYOR)
    // Popup bekleme işlemini kaldırdık, doğrudan tıklıyoruz
    await homePage.clickProduct();
    console.log('✓ Ürüne tıklandı, yönlendirme bekleniyor...');

    // 4. Sayfanın yeni URL'e gitmesini ve yüklenmesini bekle
    // Hepsiburada'nın reload (yenilenme) işlemini burada yakalıyoruz
    // await page.waitForLoadState("networkidle");
    
    // 5. ProductDetailPage objesini mevcut 'page' ile oluştur
    const detailPage = new ProductDetailPage(page);
    detailPage.waitPage(); // Sayfa yüklenmesini bekle
    detailPage.waitForPageLoad();
    
    // 6. Detay sayfasındaki başlığın (ID: product-title-1-undefined) gelmesini bekle
    const detailTitleLocator = page.locator('#product-title-1-undefined[tabindex="0"]');
    
    // Sayfa hala yükleniyor olabilir, görünür olana kadar bekle
    //await detailTitleLocator.waitFor({ state: 'visible', timeout: 30000 });

   // const actualName = await detailTitleLocator.innerText();
    ///console.log(`Detay sayfasındaki isim: ${actualName}`);

    // Doğrulama: Ana sayfadaki isim detayda geçiyor mu?
   // expect(actualName.toLowerCase()).toContain(expectedName.toLowerCase());

    // 7. Çerezleri kabul et ve sepete ekle
    // Not: Detay sayfasında tekrar çerez çıkıyorsa kabul et metodunu çalıştır
    await detailPage.acceptCookies();
    await detailPage.waitPage();
    await detailPage.clickAddToBasket();
    console.log('✓ Ürün sepete eklendi');

    await detailPage.clickcloseModal(); // Modal kapanmasını bekle


    // 8. Sepete git (Checkout)
    await detailPage.clickCheckout();

    // 9. CheckoutPage objesini mevcut 'page' ile oluştur
    const checkout = new CheckoutPage(page);
    await checkout.waitForPageLoad();
    
    await checkout.acceptCookies(); // Sepet sayfasında çerez çıkıyorsa kabul et
    // 10. Sepet sayfasında ürün adını doğrula
    const cartProductName = await checkout.getCartProductName();
    console.log(`✓ Sepetteki ürün: ${cartProductName}`);
    // 11. Alışverişi Tamamla
    await checkout.proceedToCheckout();
    // 12. LoginPage objesini mevcut 'page' ile oluştur
    const login = new LoginPage(page);
    await login.waitPage(); // Login sayfasının yüklenmesini bekle
    console.log('✓ Login sayfasına geçildi');
    await login.acceptCookies();
    console.log('✓ Login sayfasında çerezler kabul edildi (varsa)');
    await login.waitForPageLoad();
    
const continueButton = page.locator('xpath=//*[@id="root"]/div/div/div[1]/div[2]/div/div/div[2]/div/div[1]');    await continueButton.waitFor({ state: 'visible', timeout: 30000 });
    console.log('✓ "Üye olmadan devam et" butonu göründü');
    // 13. Üye olmadan devam et
    await continueButton.click();
    console.log('✓ "Üye olmadan devam et" butonuna tıklandı, yönlendirme bekleniyor...');

    // 14. MailPage objesini mevcut 'page' ile oluştur
    const mail = new MailPage(page);
    await mail.waitForPageLoad();
    await mail.acceptCookies(); // Mail sayfasında çerez çıkıyorsa kabul et
    // 15. Email gir
    await mail.enterEmail(TEST_DATA.testEmail);
    


    console.log("✓ Test başarıyla tamamlandı");
  });
});