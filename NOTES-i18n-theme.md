# TR/EN dil desteği + açık/koyu tema — tamamlandı

Bu dosya artık yarım kalan bir işi değil, sonradan yanlışlıkla bozulması kolay
kararları belgeliyor. İki özellik de bitti.

## Kararlar

| Konu | Karar |
| --- | --- |
| Çeviri kapsamı | Arayüz **ve** tüm içerik — 20 ülke, 126 miras, ~440 bilgi maddesi. **Tamamlandı.** |
| Tema | Yalnızca **açık** ve **koyu**. Sistem seçeneği yok. |
| Tema kapsamı | **Küre dahil her sayfa** temayı takip eder |
| URL yapısı | `/en/...` ve `/tr/...` alt yol yönlendirmesi (statik üretilir) |
| Slug'lar | Her iki dilde aynı (`/tr/country/turkiye`, `/en/country/turkiye`) |

> Tema kapsamı bir kez değişti: başlangıçta küre her koşulda koyu kalıyordu,
> sonra temayı takip etmesi istendi. Zorla-koyu mekanizması (`[data-theme="dark"]`
> bloğu) stil dosyasında duruyor çünkü geçiş düğmesi aynı özniteliği `<html>`
> üzerine yazıyor — ama artık hiçbir sayfa onu alt ağaç olarak kullanmıyor.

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
  (JSON-LD etiketi bundan etkilenmez: `application/ld+json` çalıştırılabilir
  bir tip değildir.)
- **Renkler token'lardan okunmalı.** Sabit `text-white/10`, `bg-white/5`,
  `text-slate-300` gibi değerler açık temada bozulur. Kullanılabilir token'lar:
  `text-ink` (başlık), `text-prose` (gövde), `text-muted`, `text-faint`,
  `var(--hover-surface)`, `var(--ring-subtle)`, `var(--glass-border)`,
  `var(--input-bg)`, `var(--dot-inactive)`, `rgb(var(--marker-glow-rgb) / …)`.
- **Tema durumu React state'inde tutulmaz.** `<html>` üzerindeki `data-theme`
  tek doğruluk kaynağıdır; `useTheme()` onu `useSyncExternalStore` ile okur.

## Çeviri yapısı

Yapısal veri (koordinat, yıl, kategori, görsel yolu) dilden bağımsızdır ve
`src/data/sites/*.ts` içinde İngilizce metinle birlikte durur. Türkçe metinler
`src/data/i18n/tr/sites/*.ts` altında miras `id`'siyle anahtarlanmış bir örtüdür
ve `src/data/i18n/index.ts` içinde birleştirilir.

Örtü **alan alan** uygulanır: bir kayıtta yalnızca `description` varsa geri
kalanı İngilizce seed'den gelir. Yeni ülke eklenirse çevirisi yazılana kadar
site tutarlı çalışmayı sürdürür.

Kapsamı doğrulamak için:

```bash
node -e "const fs=require('fs');const ids=new Set();for(const f of fs.readdirSync('src/data/sites')){for(const m of fs.readFileSync('src/data/sites/'+f,'utf8').matchAll(/^\s{4}id: \"([^\"]+)\"/gm))ids.add(m[1])}const tr=new Set();for(const f of fs.readdirSync('src/data/i18n/tr/sites')){for(const m of fs.readFileSync('src/data/i18n/tr/sites/'+f,'utf8').matchAll(/^  \"([a-z]{2}-[a-z0-9-]+)\":/gm))tr.add(m[1])}console.log(tr.size+'/'+ids.size)"
```

## Test altyapısı (`npm run verify:ui`)

Kurulu Edge'i CDP üzerinden sürer; ek bağımlılık yok. Dev sunucusu :3000'de
açık olmalı. Kapsadıkları: küre/WebGL, kart açılımı, iki dil, iki tema, kök
yönlendirme, yumuşak (istemci içi) gezinme, kontrast, konsol hataları.
Şu an **33/33**.

Yazarken dikkat edilecekler:

- Sabit `sleep` yerine `page.waitFor(...)` kullan — çıkış animasyonları
  etrafında sabit beklemeler kararsızdır.
- Tıklama için `page.clickAt(x, y)` kullan. `element.click()` `pointer-events`
  kurallarını atlar ve tam da yakalanması gereken hataları görmez.
- Yeni bir sayfa/akış eklerken hem `Page.navigate` (tam yenileme) hem de
  bağlantıya tıklayarak (yumuşak geçiş) dene. İkisi farklı kod yolu; bir React
  uyarısı sadece ikincisinde ortaya çıkmıştı.
- Konsol kontrolü kendini sınar (bilerek `console.error` atıp yakalandığını
  doğrular). Bu kontrolü silme — kontrolün kendisi bir kez sessizce bozulmuştu.
- Okunabilirlik `WORST_CONTRAST` ile ölçülür, göz kararıyla değil; WCAG AA
  (4.5:1) altına düşerse fail verir.

## Olası sonraki adımlar

- Dalı `main` ile birleştirmek.
- Küre sayfası arka planda dururken render döngüsü sürüyor; sekme gizlendiğinde
  `pauseAnimation()` ile durdurmak pil ve CPU kazandırır.
- Daha fazla ülke eklemek: `src/data/sites/` altına dosya, `src/data/index.ts`
  içine kayıt, `npm run fetch:images && npm run download:images`, sonra Türkçe
  örtü.
