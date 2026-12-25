# Konu 21 hazırlık incelemesi — 21 Aralık 2026

Konu 21’in sekiz dilde taslak paketi tamamlandı. Hedef 28 Aralık Pazartesi 10.00 Europe/London koşullu yayın. [Brief](tracking-asteroids-for-kids-brief.md), konu seçimi ve yazım sınırlarını kaydeder. Seçim, bugün yayımlanan konu 20’den sonraki editoryal devamdır.

## İçerik ve ürün

Yazı, hizalanmış görüntülerde yer değiştiren noktanın bulunmasını, adayın mevcut kayıtlarla karşılaştırılmasını ve takip ölçümlerinin yörünge tahminine katkısını anlatır. Üç kâğıt kare etkinliği, gözlem ve tahminin nasıl kontrol edildiğini gösterir. Konum, zaman ve yörünge terimleri sekiz dilde incelendi. İç bağlantılar başlangıç ve yakın asteroit rehberine yönelir. İlgili yazılar, her dilde yakın asteroit ve hız rehberleridir.

App Store iOS 1.5.9 bilgisi 21 Aralık’ta Apple lookup ile doğrulandı. Google Play açıklaması NASA verisiyle sunulan ziyaretçiler ve ebeveyn kapısı hakkındaki metni destekliyor. Kurulu Android sürümü bilinmiyor. Hazırlık, gösterilen bilim bilgisini bir yetişkinle okuma ve kaynağa bakma önerisiyle sınırlı.

İlk bağlantı taramasında iki JPL sayfası HTTP 403, Subaru ve TÜBİTAK hedefleri ağ hatası verdi. Makalelerde bunlar Rubin Gözlemevi, Minor Planet Center, Japonya Ulusal Astronomi Gözlemevi ve NASA’nın erişilebilen sayfalarıyla değiştirildi. Son sürümdeki kaynak, mağaza ve iç bağlantılar **80 benzersiz GET isteğinde HTTP 200** döndürdü. **48 sayfa içi hedef** bulundu.

## Kapak ve dil

Konuya özel kapak yerleşik image_gen ile üretildi. 1200×630 JPEG’de teleskop, altın noktanın yer değiştirdiği iki görüntü ve takip ölçümlerini simgeleyen büyüteçli iz bulunur. Kapak alt metni ve birer kelimelik etiketler EN, TR, JA, KO, zh-Hans, FR, DE ve ES için hazır. [Üretim prompt’u](tracking-asteroids-for-kids-cover-prompt.md) ve [varlık kaydı](tracking-asteroids-for-kids-assets.json) kapak ile sekiz kaynağın hash’lerini içerir.

AI destekli yazar incelemesinde açık kritik olgu veya çeviri sorunu bulunmadı. Bağımsız ana dil editörü ve fiziksel cihaz incelemesi yapılmadı. Sekiz kapak ve temsilî okuma ekranları görsel olarak incelendi.

## Test ve yayın sınırı

- **67 test başarılı, 0 hata.** Tam üretim derlemesi **509 dosya** üretti ve route, veri şeması, sitemap ve gezinme kontrolleri geçti.
- **Sekiz özel noindex önizleme.** Pixel 7 dokunmatik emülasyonunda 320, 390 ve 430 CSS pikselde **24 kontrol** geçti. Başlık, dil, alt metin, görseller, üç kapak etiketi, soru listesi ve iki ilgili yazı doğrulandı. Klavye ve dokunma ile sekiz dil menüsü çalıştı.
- **128 kaynak, 15 üretim konusu ve 120 makale.** Sekiz yeni yazı `draft: true` ve ortak 2099 yer tutucu tarihleriyle kaldı. Gerçek üretim makaleleri ve sitemap, yeni taslak sayfaları dışarıda bıraktı.
- **28 Aralık 10.00 simülasyonu.** Yalnızca bellekte uygulanan yayın alanları 16 konu ve 128 makale oluşturdu. Sekiz yeni sayfa kendi canonical bağlantısı, sekiz dil alternatifi ve x-default girdisiyle oluşturuldu. Çıktı ignored önizleme dizinindedir.

Yerel kanıtlar `.rockimals-blog-preview/topic21-readiness-2026-12-21/` altında. Bu hazırlık sırasında commit, push veya deploy yapılmadı. 25 Aralık Cuma ve 28 Aralık Pazartesi kontrolleri runbook’a bağlıdır. Git teslimi ve güncel yayın koşulları ayrıca doğrulanır.

## Git teslimi

Kullanıcı, hazırlık tamamlandıktan sonra konu 21 paketinin commit edilip origin/main’e push edilmesini onayladı. Bu hazırlık commit’inde `[skip netlify]` kullanılır. Sekiz yazı 28 Aralık koşullu otomatik yayın kontrolüne kadar taslak ve 2099 tarihleriyle kalır.

## 25 Aralık ürün incelemesi

[iOS 1.5.10 ürün kaydı](product-reference-2026-12-25.json) ve [bakım incelemesi](product-access-maintenance-2026-12-25.md) yeni erişim koşullarını kaydeder. Bağlantılı rehberler ve sekiz taslağın ürün sürümü bilgisi güncellendi. Önceki 1.5.9 incelemesi tarihsel hazırlık kaydıdır. Konu 21’in hedefi 28 Aralık koşullu yayın ve kaynakları taslak olarak kalır.
