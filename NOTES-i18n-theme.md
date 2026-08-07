# Devam eden iş: TR/EN dil desteği + açık/koyu tema

Bu dosya yarım kalan işin durumunu tutar. Çeviri tamamlandığında silinebilir.

Dal: `feature/i18n-and-theme` (GitHub'a gönderildi). `main` çalışan sürümü korur.

## Kararlaştırılanlar

| Konu | Karar |
| --- | --- |
| Çeviri kapsamı | Arayüz **ve** tüm içerik (20 ülke, 126 miras, ~440 bilgi maddesi) |
| Tema | Yalnızca **açık** ve **koyu**. Sistem seçeneği yok. |
| Tema kapsamı | **Küre dahil her sayfa** temayı takip eder |
| URL yapısı | `/en/...` ve `/tr/...` alt yol yönlendirmesi (SEO için, statik üretilir) |
| Slug'lar | Her iki dilde aynı kalır (`/tr/country/turkiye`, `/en/country/turkiye`) |

> Tema kapsamı bir kez değişti: başlangıçta küre her koşulda koyu kalıyordu,
> sonra temayı takip etmesi istendi. Zorla-koyu mekanizması (`[data-theme="dark"]`
> bloğu) stil dosyasında duruyor çünkü geçiş düğmesi aynı özniteliği `<html>`
> üzerine yazıyor — ama artık hiçbir sayfa onu alt ağaç olarak kullanmıyor.

## Durum: altyapı bitti, kalan iş yalnızca çeviri

Diller, temalar, rotalar ve testler çalışır durumda. `npm run verify:ui`
**33/33** geçiyor.

Geriye kalan tek iş **105 mirasın Türkçe metni**. Örtü sistemi eksik kayıtlarda
İngilizceye düştüğü için site şu hâliyle de tutarlı çalışır.

| Bölge | Miras | Durum |
| --- | --- | --- |
| Türkiye | 21 | ✅ çevrildi |
| Avrupa (İtalya, Fransa, İspanya, Yunanistan, Almanya, BK, Rusya) | 44 | ⬜ |
| Asya (Çin, Hindistan, Japonya, Kamboçya, Ürdün) | 26 | ⬜ |
| Amerika (ABD, Meksika, Peru, Brezilya) | 21 | ⬜ |
| Afrika/Okyanusya (Mısır, Fas, Avustralya) | 14 | ⬜ |

Yeni dosya `src/data/i18n/tr/sites/<bölge>.ts` olarak yazılır ve
`src/data/i18n/index.ts` içindeki `siteOverlays.tr` nesnesine yayılır.
Anahtar = miras `id`'si (ör. `tr-goreme`); her kayıt `name`, `city`, `location`,
`description`, `interestingFacts[]` taşır. Şablon için `tr/sites/turkiye.ts`.

## Mimarinin can alıcı noktaları

- **`en.ts` bilinçli olarak `as const` kullanmaz.** Kullanılırsa her dizgi
  literal tipe dönüşür ve `tr.ts` İngilizce metinlerin aynısını yazmak zorunda
  kalır. Mevcut hâli şekli korur, değerleri `string`'e genişletir — eksik ya da
  yanlış yazılmış anahtar yine derleme hatası verir.
- **Kök layout `app/[locale]/layout.tsx` içindedir.** `<html lang>` locale'e
  göre değişebilsin diye; doküman bunu açıkça destekliyor. `app/layout.tsx` yok.
- **Yönlendirme `src/proxy.ts` ile yapılır**, `middleware.ts` ile değil — v16'da
  isim değişti.
- **`InlineScript` bir istemci bileşenidir ve öyle kalmalı.** Sunucu
  bileşeninden çağrılırsa `typeof window` hep sunucuda değerlendirilir, script
  tipi çalıştırılabilir kalır ve React her istemci yönlendirmesinde uyarır.
- **Renkler token'lardan okunmalı.** Sabit `text-white/10`, `bg-white/5`,
  `text-slate-300` gibi değerler açık temada bozulur. Kullanılabilir token'lar:
  `text-ink` (başlık), `text-prose` (gövde), `text-muted`, `text-faint`,
  `var(--hover-surface)`, `var(--ring-subtle)`, `var(--glass-border)`,
  `var(--input-bg)`, `var(--dot-inactive)`, `rgb(var(--marker-glow-rgb) / …)`.
- **Tema durumu React state'inde tutulmaz.** `<html>` üzerindeki `data-theme`
  tek doğruluk kaynağıdır; `useTheme()` onu `useSyncExternalStore` ile okur.

## Test altyapısı (`npm run verify:ui`)

Kurulu Edge'i CDP üzerinden sürer; ek bağımlılık yok. Dev sunucusu :3000'de
açık olmalı. Kapsadıkları: küre/WebGL, kart açılımı, iki dil, iki tema, kök
yönlendirme, yumuşak (istemci içi) gezinme, konsol hataları.

Yazarken dikkat edilecekler:

- Sabit `sleep` yerine `page.waitFor(...)` kullan — çıkış animasyonları etrafında
  sabit beklemeler kararsızdır.
- Tıklama için `page.clickAt(x, y)` kullan. `element.click()` `pointer-events`
  kurallarını atlar ve tam da yakalanması gereken hataları görmez.
- Yeni bir sayfa/akış eklerken hem `Page.navigate` (tam yenileme) hem de
  bağlantıya tıklayarak (yumuşak geçiş) dene. İkisi farklı kod yolu; bir React
  uyarısı sadece ikincisinde ortaya çıkmıştı.
- Konsol kontrolü kendini sınar (bilerek `console.error` atıp yakalandığını
  doğrular). Bu kontrolü silme — kontrolün kendisi bir kez sessizce bozulmuştu.
- Okunabilirlik `WORST_CONTRAST` ile ölçülür, göz kararıyla değil; WCAG AA
  (4.5:1) altına düşerse fail verir. Şu an her iki sayfada 5.59:1.

## Sıradaki iş

Çeviriye devam: `src/data/i18n/tr/sites/europe-west.ts` (İtalya 8, Fransa 7,
İspanya 7) ile başlanabilir. Kaynak metinler `src/data/sites/europe-west.ts`.
