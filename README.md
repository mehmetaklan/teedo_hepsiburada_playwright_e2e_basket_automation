# Hepsiburada Test Automation - POM Pattern

## 📋 Proje Yapısı

```
hepsiburada_test_automation_case/
├── config/
│   └── constants.ts           # URLs, selectors, timeouts, test data
├── fixtures/
│   └── testSetup.ts           # Custom fixtures with page objects
├── pages/
│   ├── BasePage.ts            # Base class for all pages
│   ├── HomePage.ts            # Homepage page object
│   ├── ProductDetailPage.ts   # Product detail page object
│   ├── CheckoutPage.ts        # Checkout page object
│   ├── LoginPage.ts           # Login page object
│   └── MailPage.ts            # Mail page object
├── tests/
│   ├── e2ebasket.spec.ts      # E2E test with popup handling
│   └── test1.spec.ts          # Standard E2E test
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Project dependencies and scripts
└── README.md                  # This file
```

## 🎯 POM (Page Object Model) Kuralları

### Uygulanan En İyi Uygulamalar:

1. **BasePage Inheritance**
   - Tüm page classes `BasePage`'den inherit eder
   - Ortak methodlar (wait, click, fill, goto) base class'ta tanımlanmıştır
   - Error handling ve logging built-in

2. **Merkezi Konfigürasyon**
   - Tüm selectors `config/constants.ts`'de merkezi olarak yönetilir
   - URLs, timeouts ve test data sabit değerler olarak tanımlanır
   - Değişiklik yapılması kolaylaştırılmış

3. **Custom Fixtures**
   - `fixtures/testSetup.ts` tüm page objects'leri sağlar
   - Test setup otomatikleştirilmiş (cookie handling, navigation)
   - Tests sadece test flow'unda, teknik detaylar page objects'te

4. **Error Handling**
   - Her method try-catch ile sarılı
   - Açıklayıcı error messages
   - Graceful failure handling

5. **Intelligent Waits**
   - Hard-coded timeouts yerine element-based waits
   - `TIMEOUTS` constant'larıyla konfigüre edilebilir
   - Sayfanın tam yüklenmesini garanti eder

6. **Test Cleanliness**
   - Testler sadece business logic içerir
   - Technical details page objects'te gizlenmiş
   - Tekrarlamalı kod minimize edilmiş

## 🚀 Kurulum ve Çalıştırma

### Kurulum
```bash
npm install
```

### Testleri Çalıştır
```bash
# Normal mod
npm test

# Headed mode (browser görünür)
npm run test:headed

# Debug mode
npm run test:debug

# UI mode (interactive)
npm run test:ui

# HTML report göster
npm run test:report
```

## 📁 Dosya Açıklamaları

### `config/constants.ts`
Tüm sabit değerler burada merkezi olarak yönetilir:
- BASE_URL: Test edilecek website
- SELECTORS: Her page için element selectors
- TIMEOUTS: Bekleme süreleri
- TEST_DATA: Test verisi (email, vb.)

### `pages/BasePage.ts`
Tüm page objects'in parent class'ı:
- `waitForElement()`: Element'i bekle
- `clickElement()`: Element'e tıkla
- `fillInput()`: Input'a text gir
- `getElementText()`: Element text'ini al
- `goto()`: Sayfaya git (cookies otomatik)

### `pages/*.ts`
Spesifik page objects:
- Her sayfa kendi responsibilty'sine sahip
- BasePage'den reuse edilen methodlar
- Business logic encapsulated

### `fixtures/testSetup.ts`
Playwright fixtures'ları:
- Tüm page objects'leri başlatır
- Custom test context sağlar
- Setup/teardown logic

### `tests/*.spec.ts`
Test cases:
- Fixture'ları kullanır
- Sadece test flow'u içerir
- Readable ve maintainable

## ✅ İyileştirmeler Yapıldı

- ✅ HomePage.getDetailTitle() uygulandı
- ✅ Tüm .js files → .ts files
- ✅ BasePage.ts oluşturuldu
- ✅ Constants dosyası oluşturuldu
- ✅ Fixtures setup oluşturuldu
- ✅ Test dosyaları temizlendi
- ✅ Error handling eklendi
- ✅ Duplicate code elimine edildi
- ✅ Hard-coded values removed
- ✅ TypeScript configuration

## 🔧 Maintenance

### Yeni Test Eklemek
```typescript
import { test, expect } from '../fixtures/testSetup';

test('Yeni test', async ({ homePage, navigateToHome }) => {
  await navigateToHome();
  // Test steps...
});
```

### Yeni Selector Eklemek
`config/constants.ts`'e ekle:
```typescript
export const NEW_PAGE_SELECTORS = {
  newElement: '.css-selector',
};
```

### Yeni Page Object
1. `pages/NewPage.ts` oluştur
2. `BasePage`'den inherit et
3. `fixtures/testSetup.ts`'e ekle

## 📝 Best Practices

1. **Selectors**: Merkezi olarak yönet (constants.ts)
2. **Waits**: Hard-coded values yerine intelligent waits
3. **Error Handling**: Her yerde try-catch
4. **Test Data**: Merkezi TEST_DATA constant'ında
5. **Fixtures**: Tüm page objects fixtures'dan al
6. **Naming**: Açık ve anlaşılır isimlendirme

## 🐛 Debugging

- `npm run test:debug` - Step-by-step debugging
- `npm run test:ui` - Interactive UI mode
- `npm run test:report` - Detailed HTML reports
- Playwright Inspector kullanı
