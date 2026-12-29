# Konu 22 hazırlık incelemesi — 29 Aralık 2026

**Hedef:** 4 Ocak 2027 Pazartesi 10.00 Europe/London, koşullu. Konu 22 `why-asteroid-lists-change` sekiz dilde taslak hazırlandı. [Brief](why-asteroid-lists-change-brief.md) ve kaynak plandaki tarihli seçim kararı yazımdan önce kaydedildi. [Kapak prompt’u](why-asteroid-lists-change-cover-prompt.md) ile [varlık ve kaynak kaydı](why-asteroid-lists-change-assets.json) üretim yöntemini, kapağın ve sekiz makalenin SHA-256 değerlerini taşır.

## İçerik ve kanıt

Tarih aralığının ilerlemesi, yeni ölçümle tahminin güncellenmesi ve gösterilen verinin kaynağı ayrı ayrı anlatılır. Üç kâğıt kart etkinliği özgün ve hayalîdir; gerçek geçiş, hız veya risk hesabı içermez. CNEOS/JPL/ESA kaynakları incelendi. CAD’nin TDB zamanını UTC veya telefon saati diye sunma hatasından kaçınıldı; okur hizmetin kendi zaman açıklamasına yönlendirilir. Kaynakların İngilizce olduğu yedi diğer dilde belirtilir.

Güncel Apple lookup, herkese açık iOS **1.5.11** ve **27 Aralık** yayın tarihini doğruladı. App Store ile Google Play’in gerçek veri ve ebeveyn kapısı ifadeleri kontrol edildi. Örnek gökyüzü sınırı yayımlanmış çevrimdışı rehber ve tarihli ürün kanıtıyla karşılaştırıldı. Mağazanın örnek veriyle ilgili her teknik ayrıntıyı açıkladığı iddia edilmez. Oyun reposu sadece teknik bağlam olarak okundu; geliştirme kodu yayınlanmış sürümdeki ekran/yenileme davranışının kanıtı sayılmadı. Kurulu Android sürümü bağımsız doğrulanmadı. Yeni yazı ücret, bölüm erişimi veya gece yarısı otomatik yenileme vaadi içermez.

**30 benzersiz kaynak/mağaza/yerel bağlantı GET isteğinde HTTP 200** döndürdü. Sekiz dilde toplam **24 gövde içi yerel bağlantı**, gerçek yayımlanmış manifest yollarına bağlandı. İlgili yazılar aynı dilde takip ve çevrimdışı rehberleridir. Başlık, açıklama, tarih terimleri, alt metin, üç kapak etiketi ve CTA metni yerelleştirildi. Kapak takvim, gözlem teleskobu ve bilgi sayfalarını simgeler; ürün ekranı veya gerçek gökyüzü tahmini değildir.

## Tarayıcı ve üretim sınırı

- Sekiz özel **noindex** önizleme açıldı. Pixel 7 dokunmatik emülasyonunda 320/390/430 CSS pikselde **24 kontrol**, sekiz klavye/dokunma dil geçişi geçti. Başlık/dil, kapak alt metni, görseller, üç yerel etiket, üç adımlı etkinlik, iki ilgili yazı ve mağaza CTA’ları doğrulandı. Kapak ve temsilî okuma ekranları görsel olarak incelendi.
- Node **24.24.0**, `npm test`: **68 başarılı, 0 hata**. Tam build **521 public dosya** üretti; route, JSON-LD, sitemap, gezinme ve iç bağlantı kontrolleri geçti. Bu testler aynı hazırlıkta yapılan kitaplık düzenlemesini de kapsar.
- Kaynaklar **136**, üretim manifesti **16 konu/128 makale**. Yeni sekiz yazı `draft: true`, ortak `2099-01-01T00:00:00Z` yayın/güncelleme yer tutucularında. Üretim sayfaları, indeksler ve sitemap yeni taslakları dışarıda bırakıyor.
- **4 Ocak 10.00 simülasyonu**, yalnız bellekte değiştirilen yayın alanlarıyla **17 konu/136 makale** oluşturdu. Sekiz örnek üretim sayfasında self-canonical, sekiz dil alternatifi ve x-default, başlık/dil, yerel etiketler, alt metin ve iki ilgili yazı doğrulandı. Gerçek kaynakların yayın alanları açılmadı.

İnceleme AI desteklidir. Bağımsız ana dil editörü ve fiziksel cihaz incelemesi yapılmadı; açık kritik olgu veya dil sorunu tespit edilmedi. Bunlar yapılmış onaylar gibi sunulmaz. Özel test kanıtları `.rockimals-blog-preview/topic22-readiness-2026-12-29/` altında tutulur.

Bu inceleme commit/push öncesinde tamamlandı; hazırlık sırasında deploy yapılmadı. Kullanıcı daha sonra 29 Aralık’ta konu 22 hazırlığı ve kitaplık düzenlemelerinin commit edilip origin/main’e gönderilmesini onayladı. Konu 22 ayrı hazırlık commit’inde `[skip netlify]` ile teslim edilir; sekiz yazı taslak ve 2099 yer tutucularında kalır. Kitaplık düzenlemesi ayrı commit’tir ve o da deploy’u atlar. Yayın koşusunda güncel kaynak/ürün, temiz/eşit repo, haftalık sınır, tam test ve canlı doğrulama kapıları tekrar uygulanır. [033](../../../specs/033-rockimals-blog-conversion-measurement.md) ve [034](../../../specs/034-rockimals-blog-weekly-publishing-readiness.md) ölçüm bağları korunur.
