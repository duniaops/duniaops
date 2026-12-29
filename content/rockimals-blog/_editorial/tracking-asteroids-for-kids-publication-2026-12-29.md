# Konu 21 yayın kararı — 29 Aralık 2026

**Konu:** Bilim insanları asteroitleri nasıl bulur ve takip eder? (`tracking-asteroids-for-kids`). 28 Aralık planlı koşusu başka işe ait çalışma ağacı değişiklikleri nedeniyle yayın alanları değiştirilmeden durdu. Kullanıcının 29 Aralık “devam edebilirsin” talimatıyla yayın yeniden değerlendirildi. Bu işlem kullanıcı talimatıyla tamamlanan yayındır; 28 Aralık'a geri tarihlenmedi. Sekiz kaynağın ortak yayın/güncelleme zamanı **2026-12-29T10:06:25.528Z**, `draft: false`.

## Yayın öncesi kapılar

- `main` ve `origin/main`, fetch sonrası `d011fcec2fd8862b8b194c88302c92054b3d8437` commit'inde eşitti; çalışma ağacı ve staging temizdi. Önceki engeli oluşturan SEO çalışması bu commit'te teslim edilmişti. Başka çalışma dosyası değiştirilmedi.
- 28 Aralık'ta başlayan Europe/London haftasında canlı manifestte yeni özgün konu yoktu. Üretimde 15 konu ve 120 makale vardı; sekiz aday URL HTTP 404'tü. Brief, inceleme, sekiz kaynak hash'i ve kapak hash'i varlık kaydıyla eşleşti. Açık kritik editoryal sorun bulunmadı.
- 29 Aralık Apple lookup kontrolünde iOS **1.5.11**, yayın zamanı **2026-12-27T01:11:10Z** doğrulandı. Güncel App Store ve Google Play metinleri yazının bilim verisi, kurgusal ziyaretçi ve ebeveyn kapısı anlatımıyla uyumlu. Yazıdaki **25 Aralık tarihli iOS 1.5.10 inceleme notu** tarihsel olarak doğru kaldığı için korunur. Kurulu Android sürümü bağımsız doğrulanmadı.
- Kaynak, mağaza ve mevcut ilgili yazı hedeflerinde **37 benzersiz GET, HTTP 200**. Kapak SHA-256: `4a0514d19ae259153ce6fde8e1ba8868ac1731065eeeed09765776a05bcb929e`. Kapak, alt metin, yerel etiketler ve yazı gövdeleri değiştirilmedi.
- Sekiz özel noindex önizleme: Pixel 7 dokunmatik emülasyonunda 320/390/430 CSS pikselde **24 kontrol** ve sekiz klavye/dokunma dil geçişi başarılı. Başlık, dil, görseller, alt metinler, üç kapak etiketi, etkinlik ve ilgili yazılar doğrulandı. Bu kontroller AI destekli inceleme ve tarayıcı emülasyonudur; bağımsız ana dil editörü veya fiziksel cihaz onayı iddia edilmez.

## Üretim doğrulaması ve teslim

Node **24.24.0** ile `npm test`: **67 başarılı, 0 hata**; tam build **520 public dosya** üretti. Route, JSON-LD, sitemap ve gezinmede kırık iç bağlantı bulunmadı. Yalnızca sekiz kaynağın `draft`, `published`, `updated` alanları değişti; manifest **16 konu ve 128 makale**, bu haftanın tek yeni konusu konu 21. Sekiz üretim sayfası, sekiz indeks, self-canonical, sekiz dil alternatifi ve x-default, aynı yazıya dil menüsü, yerel etiketler ve iki ilgili yazı doğrulandı. Sitemap **144 URL** içerir: 128 makale, sekiz indeks, sekiz bugün sayfası.

Özel kanıtlar `.rockimals-blog-preview/topic21-publication-2026-12-29/` altında. Bu kayıt testlerden sonra ve commit/push öncesi yazıldı. Push'un başlatacağı Git-CD deploy'unun kimliği, gerçek canlıya geçiş zamanı ve sekiz canlı HTTP doğrulaması bu sohbette ayrıca raporlanır. Programın 4/8/13. hafta ölçüm bağları [033](../../../specs/033-rockimals-blog-conversion-measurement.md) ve [034](../../../specs/034-rockimals-blog-weekly-publishing-readiness.md) kayıtlarında korunur; erişilemeyen veri bilinmiyor kalır.

## Yayın hedefleri

- en: https://rockimals.duniaops.com/blog/how-scientists-find-and-track-asteroids
- tr: https://rockimals.duniaops.com/tr/blog/bilim-insanlari-asteroitleri-nasil-takip-eder
- ja: https://rockimals.duniaops.com/ja/blog/shouwakusei-hakken-tsuiseki
- ko: https://rockimals.duniaops.com/ko/blog/sohaengseong-balgyeon-chujeok
- zh-Hans: https://rockimals.duniaops.com/zh-Hans/blog/xiao-xing-xing-fa-xian-zhui-zong
- fr: https://rockimals.duniaops.com/fr/blog/comment-reperer-et-suivre-les-asteroides
- de: https://rockimals.duniaops.com/de/blog/wie-asteroiden-entdeckt-und-verfolgt-werden
- es: https://rockimals.duniaops.com/es/blog/como-descubren-y-siguen-los-asteroides
