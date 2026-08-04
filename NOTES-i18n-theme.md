# Devam eden iş: TR/EN dil desteği + açık/koyu tema

Bu dosya yarım kalan işin durumunu tutar. İki özellik tamamlandığında silinebilir.

## Kararlaştırılanlar

| Konu | Karar |
| --- | --- |
| Çeviri kapsamı | Arayüz **ve** tüm içerik (20 ülke, 126 miras, ~440 bilgi maddesi) |
| Tema kapsamı | Küre her zaman koyu kalır; ülke sayfaları / kartlar / detay paneli tema değiştirir |
| URL yapısı | `/en/...` ve `/tr/...` alt yol yönlendirmesi (SEO için, statik üretilir) |
| Slug'lar | Her iki dilde aynı kalır (`/tr/country/turkiye`, `/en/country/turkiye`) |

## Durum: altyapı bitti, kalan iş yalnızca çeviri

Diller, temalar, rotalar ve testler çalışır durumda. `npm run verify:ui` 25/25
geçiyor (iki dil, iki tema, kök yönlendirme, küre, kart açılımı dahil).

Geriye kalan tek iş **105 mirasın Türkçe metni**. Örtü sistemi eksik kayıtlarda
İngilizceye düştüğü için site şu hâliyle de tutarlı çalışır.

| Bölge | Miras | Durum |
| --- | --- | --- |
| Türkiye | 21 | ✅ çevrildi |
| Avrupa (İtalya, Fransa, İspanya, Yunanistan, Almanya, BK, Rusya) | 44 | ⬜ |
| Asya (Çin, Hindistan, Japonya, Kamboçya, Ürdün) | 26 | ⬜ |
| Amerika (ABD, Meksika, Peru, Brezilya) | 21 | ⬜ |
| Afrika/Okyanusya (Mısır, Fas, Avustralya) | 14 | ⬜ |

Yeni dosya `src/data/i18n/tr/sites/<bölge>.ts` olarak yazılıp
`src/data/i18n/index.ts` içindeki `siteOverlays.tr` nesnesine yayılır.

## Tamamlananlar

- `src/lib/i18n/config.ts` — `Locale` tipi, `matchLocale()` (Accept-Language eşleme)
- `src/lib/i18n/dictionaries/en.ts` — ~90 arayüz dizgisi, kanonik şekil
- `src/lib/i18n/dictionaries/tr.ts` — Türkçe karşılıkları, `Dictionary` tipiyle bağlı
- `src/lib/i18n/index.ts` — `getDictionary()`, `t()` yer tutucu değişimi, `plural()`
- `src/lib/types.ts` — `LocalizedSite` ve `LocalizedCountry` örtü tipleri eklendi
- `src/data/i18n/tr/countries.ts` — 20 ülkenin Türkçe adı, bölgesi ve açıklaması

Tip kontrolü ve lint bu noktada temiz.

### Dikkat: `as const` tuzağı

`en.ts` bilinçli olarak `as const` **kullanmaz**. Kullanılırsa her dizgi literal tipe
dönüşür ve `tr.ts` İngilizce metinlerin aynısını yazmak zorunda kalır. Mevcut hâli
şekli korur, değerleri `string`'e genişletir — eksik/yanlış anahtar yine derleme
hatası verir.

## Sıradaki adımlar

1. **İçerik çevirisi** (en uzun kısım, ~30.000 kelime)
   - `src/data/i18n/tr/sites/turkiye.ts` — 21 miras
   - `.../europe-west.ts`, `europe-north.ts`, `asia.ts`, `americas.ts`, `africa-oceania.ts`
   - Her kayıt: `name`, `city`, `location`, `description`, `interestingFacts[]`
   - Anahtar = miras `id`'si (ör. `tr-goreme`). Eksik kayıtlar İngilizceye düşer.
2. **`src/data/index.ts` locale'e duyarlı hâle getirilmeli**
   - `sites` / `countriesWithSites` / `getCountry` sabit dizi olmaktan çıkıp
     `getSites(locale)` gibi fonksiyonlara dönüşmeli; örtüyü İngilizce seed üzerine bindirir.
3. **Rota yapısı** — `src/app/[locale]/` altına taşı
   - `page.tsx`, `country/[slug]/page.tsx`, `layout.tsx`, `not-found.tsx`
   - Kök `/` → `matchLocale()` ile `/en` veya `/tr`'ye yönlendirme
   - `generateStaticParams` locale × slug üretmeli
4. **Tema altyapısı**
   - `globals.css`: mevcut `@theme` değişkenlerini `:root[data-theme="light"]`
     altında ez. Özgüllük için `:root[...]` kullan (düz `[data-theme]` `:root` ile eşit çıkar).
   - Açık tema için kategori renkleri koyulaştırılmalı (`#d4a24c` beyaz üstünde kontrastsız).
   - Ana sayfa temadan bağımsız koyu kalmalı.
   - Flash önleme: `layout.tsx` içine `<head>` betiği, boyamadan önce
     localStorage'dan okuyup `data-theme` yazar.
5. **Bileşenler** — sabit metinleri sözlükten al, `locale` prop'unu ilet
6. **Dil/tema anahtarları** + `hreflang` alternatifleri + locale'e göre metadata
7. **Doğrulama** — `npm run verify:ui` iki dil ve iki tema için genişletilmeli
   (`/tr/country/turkiye` yüklenmeli, tema değişince `data-theme` değişmeli)

## Bilinen riskler

- Küre marker'ları `document.createElement` ile kuruluyor; erişilebilirlik
  etiketleri de sözlükten gelmeli (`home.marker.*`).
- Leaflet karo katmanı koyu tema için seçilmişti (CARTO dark). Açık temada
  `light_all` karolarına geçmek gerekir.
- `verify-ui.mjs` sabit `sleep` yerine `waitFor` kullanır; yeni testlerde de öyle olsun.
