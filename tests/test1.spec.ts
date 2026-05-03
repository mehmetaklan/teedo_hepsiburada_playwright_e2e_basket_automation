import { test, expect } from '../fixtures/testSetup';
import { TEST_DATA } from '../config/constants';

test.describe('Hepsiburada Ana Sayfa Testleri', () => {
  test('Ana Sayfa Ürün Başlığı Doğrulaması', async ({
    homePage,
    productDetailPage,
    checkoutPage,
    loginPage,
    mailPage,
    navigateToHome,
  }) => {
    test.setTimeout(60000);

    // 1. Ana Sayfaya Git ve cookies kabul et
    await navigateToHome();

    // 2. Ürüne scroll yap ve ürün başlığını al
    await homePage.scrollToProduct();
    const productTitle = await homePage.getDetailTitle();
    console.log(`✓ Ürün başlığı alındı: ${productTitle}`);

    // 3. Ürüne tıkla
    await homePage.clickProduct();
    console.log('✓ Ürüne tıklandı');

    // 4. Detay sayfasında başlığı al
    const detailTitle = await productDetailPage.getDetailTitle();
    expect(detailTitle).toBeTruthy();
    console.log(`✓ Detay başlığı: ${detailTitle}`);

    // 5. Sepete ekle
    await productDetailPage.clickAddToBasket();
    console.log('✓ Ürün sepete eklendi');

    // 5.1. Sepet sayısını kontrol et
    const basketCount = await productDetailPage.checkBasket();
    console.log(`✓ Sepetteki ürün sayısı: ${basketCount}`);

    // 6. Sepete git
    await productDetailPage.clickCheckout();
    console.log('✓ Sepete gidildi');

    // 7. Sepetteki ürün adını al
    const cartProductName = await checkoutPage.getCartProductName();
    expect(cartProductName).toBeTruthy();
    console.log(`✓ Sepetteki ürün: ${cartProductName}`);

    // 8. Alışverişi tamamla
    await checkoutPage.proceedToCheckout();
    console.log('✓ Alışverişi tamamla tıklandı');

    // 9. Üye olmadan devam et
    await loginPage.continueWithoutLogin();
    console.log('✓ Üye olmadan devam edildi');

    // 10. Email gir
    await mailPage.enterEmail(TEST_DATA.testEmail);
    console.log(`✓ Email girildi: ${TEST_DATA.testEmail}`);

    console.log('✓ Test başarıyla tamamlandı');
  });
});