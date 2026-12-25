# Ürün erişimi bakımı — 25 Aralık 2026

Kullanıcı, cuma kontrolünde bildirilen eksiklerin bu sohbette tamamlanmasını istedi. Bu manuel çalışma konu 21’in 28 Aralık hazırlığını ve bağlantılı ürün bilgilerinin bakımını kapsar. Düzenlemeler yerelde tamamlandı. Konu 21 sekiz dilde taslak. Kullanıcı daha sonra aynı gün bakım paketinin commit, push ve mevcut rehberler için üretim yayınını onayladı.

## Doğrulanan erişim koşulları

[25 Aralık ürün kaydı](product-reference-2026-12-25.json) herkese açık iOS **1.5.10** ve **22 Aralık 18.48.05Z** yayın zamanını içerir. Apple lookup tekrar sorgulandı. Güncel Google Play açıklaması aynı erişim ayrımını kullanıyor. Kurulu Android sürümü bağımsız doğrulanmadı.

- Ücretsiz olarak bir hikâye bölümü seçilebilir ve tekrar okunabilir. Önceden kazanılmış bölümler erişilebilir kalır.
- Başlangıç kataloğundaki oyunlar ilk oyundan itibaren üç gün ücretsizdir.
- Piknik’te Barney’nin macerası ücretsiz tekrar oynanabilir. Tam Piknik oyunu satın alımı, aktif aylık veya yıllık Plus ve ayrı tek seferlik ödeme gerektirir.
- Satın alınan Piknik oyunu Plus bittikten sonra da kullanılabilir. Tam Erişim Piknik’i kapsar.
- Mevcut altı anlatım dili ve Korece/Basitleştirilmiş Çince için İngilizce dinleme seçeneği mağaza metinleriyle uyumludur.

Piknik’e dair bilgi mağazadaki açıklamayla sınırlıdır. Uygulama deposunun commit edilmiş dil dosyaları yalnızca Piknik ve Tam Erişim terimlerini karşılaştırmak için okundu. Kaynak commit `62dae9f`. O depodaki çalışma dosyalarına müdahale edilmedi.

## Güncellenen kapsam

Altı mevcut rehberin sekiz dildeki 48 kaynağı güncellendi. Başlangıç, ücretsiz/Plus, ebeveyn kontrolü, bölüm açma, Earth Shield ve çevrimdışı kullanım rehberleri iOS 1.5.10 ürün incelemesini taşır. Ücretsiz bölüm, oyun ve Piknik erişimi hakkında ilgili paragraflar düzeltildi. Bölüm açma yazısının sekiz meta açıklamasından eski üç bölüm bilgisi kaldırıldı.

Sekiz dilli ürün sayfasındaki erişim bölümü ve SSS, üretilen İngilizce kaynak sayfası ve sekiz dilli destek sayfası aynı metinlerle hizalandı. Almanca erişim paragrafının dilbilgisi de düzeltildi.

Konu 21’in sekiz taslağında ürün sürümü ve tarihli inceleme notu güncellendi. Bilim metni, kapak, etiketler, bağlantılar, slug ve yayın alanları korundu. Brief ve varlık kaydı yeni ürün incelemesine bağlandı. Runbook’un ürün kaynağı 25 Aralık kaydını gösterir. Önceki tarihli ürün ve yayın kayıtları tarihsel belge olarak tutulur.

## Tamamlanan kontroller

- Node 24.24.0 ile `npm test` **67 test, 0 hata** sonucunu verdi. **512 üretim dosyası**, route, JSON-LD, sitemap ve gezinme kontrolleri geçti.
- **72 sayfa ve 216 telefon genişliği kontrolü** tamamlandı. 48 mevcut rehber, sekiz taslak, sekiz ürün ve sekiz destek sayfası Pixel 7 dokunmatik emülasyonunda 320, 390 ve 430 CSS pikselde açıldı. Güncel ücretsiz erişim, Piknik metni ve ürün inceleme notları görünür içerikte doğrulandı. Sayfa taşması bulunmadı. Sekiz taslağın etiketleri ve klavye/dokunma ile dil geçişleri doğrulandı.
- Kaynak ve canlı bağlantılara **149 GET isteği** yapıldı, tamamı HTTP 200 döndürdü. Derlemedeki **60 yerel varlık** ve **362 sayfa içi hedef** doğrulandı.
- Başlık, slug, görsel, alt metin, kategori, ilk yayın tarihi ve draft alanları önceki kaynaklarla karşılaştırıldı. Mevcut yazıların ilk yayın zamanı korundu. Konu 21’in sekiz kaynağı `draft: true`, published ve updated alanları ortak 2099 yer tutucusunda.
- Üretim seçimi **15 konu / 120 makale**. Yeni taslak sayfalar sitemap ve gerçek üretim makalelerinin dışında. Ayrı 28 Aralık 10.00 simülasyonu **16 konu / 128 makale** üretti. Sekiz yeni sayfanın canonical ve sekiz dil + x-default bağlantıları doğrulandı.
- Konu 21’in kapak hash’i korundu, sekiz metin hash’i güncel incelemeye göre yenilendi. Görünüm incelemesi yazar kontrolü ve telefon emülasyonudur. Bağımsız ana dil veya fiziksel cihaz kabulü yapılmadı.

Kanıtlar `.rockimals-blog-preview/product-access-maintenance-2026-12-25/` altında tutulur. Bunlar baseline karşılaştırması, ekranlar, test ve bağlantı sonuçları ile gelecek yayın simülasyonudur.

## Teslim ve 28 Aralık kontrolü

Hazırlık aşamasında yerel doğrulamalar tamamlandı. Kullanıcının sonraki izni bakım paketinin normal commit ve origin/main push işlemini, ardından mevcut rehberlerin üretim yayınını kapsar. Push’un başlattığı Netlify üretim yayını ve canlı doğrulama sonucu bu sohbette raporlanır. Konu 21’in sekiz kaynağı 28 Aralık koşullu yayın kontrolüne kadar taslak kalır. Otomasyon o gün güncel ürün, temiz/eşit repo ve tam test koşullarını yeniden kontrol eder.
