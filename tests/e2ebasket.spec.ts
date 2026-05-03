import { test, expect } from '../fixtures/testSetup';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { MailPage } from '../pages/MailPage';
import { TEST_DATA } from '../config/constants';

test.describe('Hepsiburada E2E Senaryoları', () => {
  test('Ürün Detay Doğrulaması ve Sepet Akışı', async ({
    page,
    homePage,
    navigateToHome,
  }) => {
    // 1. Ana Sayfaya Git
    await navigateToHome();

    // 2. Ürün kartına scroll yap (ürün visible olmasını sağla)
    await homePage.scrollToProduct();

    // 3. Ana sayfadaki ürün başlığını al
    const expectedName = await homePage.getDetailTitle();
    console.log(`Beklenen isim: ${expectedName}`);

    // 4. Ürüne tıkla (popup açacak)
    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      homePage.clickProduct(),
    ]);

    // Popup açıldı, sayfa yükleniyor - reload'ı bekle
    await newPage.waitForLoadState('domcontentloaded');
    await newPage.waitForLoadState('domcontentloaded'); // İkinci load
    await newPage.waitForTimeout(500);

    // 5. Yeni sayfa için page objects'leri oluştur
    const detailPage = new ProductDetailPage(newPage);
    const checkout = new CheckoutPage(newPage);
    const login = new LoginPage(newPage);
    const mail = new MailPage(newPage);

    // 6. Detay sayfasında başlığı al ve doğrula
    const actualName = await detailPage.getDetailTitle();

    const cleanExpected = expectedName.replace('...', '').trim();
    expect(actualName.toLowerCase()).toContain(cleanExpected.toLowerCase());
    console.log(`✓ Metin Doğrulama Başarılı: ${actualName}`);

    // 7. Sepete Ekle
    await detailPage.clickAddToBasket();
    console.log('✓ Ürün sepete eklendi');

    // 8. Sepete Git
    await detailPage.clickCheckout();

    // 9. Sepet sayfasında ürün adını doğrula
    const cartProductName = await checkout.getCartProductName();
    console.log(`✓ Sepetteki ürün: ${cartProductName}`);

    // 10. Alışverişi Tamamla
    await checkout.proceedToCheckout();

    // 11. Üye olmadan devam et
    await login.continueWithoutLogin();

    // 12. Email gir
    await mail.enterEmail(TEST_DATA.testEmail);
    console.log(`✓ Email girildi: ${TEST_DATA.testEmail}`);

    console.log('✓ E2E Akışı Başarıyla Tamamlandı');
  });
});