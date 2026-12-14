# Konu 20 — hazırlık incelemesi, 14 Aralık 2026

**Sonuç: sekiz dilde yerel hazırlık tamamlandı; yeni yazıların tamamı taslak.** Hedef 21 Aralık Pazartesi 10.00 Europe/London koşullu yayın. Bu kayıt yayın yapıldığı veya gelecek yayının kesinleştiği anlamına gelmez. Commit, push ve deploy bu hazırlıkta yapılmadı.

## Kapsam ve kaynaklar

[Brief](near-earth-asteroids-for-kids-brief.md) taslaklardan önce yazıldı; karar aynı kaynak plandaki tarihli devam bölümüne işlendi. Konu 19’un bugünkü yayın kaydı önceki kararın gerçekleştiğini gösterir. Sonraki hafta için başka sıra oluşturulmadı. 7 Aralık özel ölçüm incelemesinin 5 Aralık kesimi yeniden değerlendirildi; yeni GSC ihracı veya başlığa kanıtlanmış talep iddiası yok. Özel ölçüm verisi commit kapsamına alınmadı.

JPL/CNEOS orbital sınıflama, belirli karşılaşmanın tarihi/uzaklığı ve çarpışma değerlendirmesi ayrıldı. Teknik sınıflamanın Güneş’e uzaklığı kullandığı açık; Dünya’ya bugünkü uzaklıkla karıştırılmıyor. Çocuk metninde 1,3 au eşiği, gerçek ziyaretçi sayıları veya günlük haber yok. “Hepsi Dünya yörüngesini keser”, “asla çarpmaz” ve “sıfır risk” iddiaları yok. UTC ile yerel takvim gününün farkı korunuyor. Özgün üç kutulu okuma kartı bilimsel ölçek veya risk simülasyonu olarak sunulmuyor; eksik bilgi tahminle doldurulmuyor.

Apple lookup 14 Aralık’ta iOS 1.5.9 / 8 Aralık 22:03:27Z yayınını yeniden doğruladı. Güncel Play açıklamasına HTTP 200 ile ulaşıldı; ücretsiz bölüm/oyun ve ses metninin mevcut olduğu kontrol edildi, fakat yeni makalelerde ücret/erişim/ses hakkı iddiası kullanılmadı. Ürün metni, yazılı tarih/uzaklık **gösteriliyorsa** okumayla sınırlı; animasyon bilimsel ölçek veya uyarı sayılmıyor. Ebeveyn kapısı ve örnek veri sınırı korunuyor. Kurulu Android sürümü doğrulanmış sayılmadı. Uygulama reposuna müdahale edilmedi.

## Dil ve görsel inceleme

| Dil | Sınıf terimi | Kapak etiketleri | Yazar incelemesi |
| --- | --- | --- | --- |
| en | near-Earth asteroid | Orbit / Date / Flyby | Başlık, anlam, alt, CTA, yerel linkler incelendi |
| tr | Dünya’ya yakın asteroit | Yörünge / Tarih / Geçiş | Aynı kapsam |
| ja | 地球近傍小惑星 | 軌道 / 日付 / 接近 | Aynı kapsam; CJK satır kırılımı |
| ko | 근지구 소행성 | 궤도 / 날짜 / 통과 | Aynı kapsam; CJK satır kırılımı |
| zh-Hans | 近地小行星 | 轨道 / 日期 / 经过 | Aynı kapsam; CJK satır kırılımı |
| fr | astéroïde proche de la Terre | Orbite / Date / Passage | Geniş sınıf, zorunlu Dünya-yörüngesi kesişimi ima edilmez |
| de | erdnaher Asteroid | Bahn / Datum / Vorbeiflug | Uzun etiket ve bileşik kelimeler incelendi |
| es | asteroide cercano a la Tierra | Órbita / Fecha / Paso | Soru işaretleri, vurgu ve yerel metin incelendi |

Yerelleştirme AI destekli yazar incelemesidir. Bağımsız ana dil editörü, fiziksel cihaz, sınıf denemesi veya kullanıcı kapak onayı yapılmış gibi gösterilmez. Yazar incelemesinde açık kritik olgu/çeviri sorunu bulunmadı; bağımsız editör incelemesi ek güvence sağlayabilir.

Konuya özel kapak built-in image_gen ile üretildi; önceki hız kapağı yalnızca stil referansı. [Prompt](near-earth-asteroids-for-kids-cover-prompt.md), [kaynak/varlık manifesti](near-earth-asteroids-for-kids-assets.json) ve kaynak/output SHA-256 kayıtları mevcut. Seçilen 1200×630 JPEG, üç boş alt alanda gerçek yerel HTML etiketleri kullanır. Güneş merkezli sembolik yörünge, takvim ve Dünya’dan ayrı geçiş görseli incelendi; çarpışma, ateş, sahte uygulama ekranı veya uydurulmuş hayvan yok.

## Doğrulama sonuçları

- Son `npm test`: **67 test, 0 hata**; **500 public dosya**, route/JSON-LD/sitemap ve iç bağlantı kontrolleri geçti. İlk sürüm testi de geçmişti; aşağıdaki içerik düzenlemesinden sonra tam test tekrarlandı.
- `preview:rockimals-blog-drafts`: **8 özel önizleme**. Kaynak toplamı **120**; üretim seçimi **14 konu / 112 makale**. Yeni sekiz kaynak `draft: true`, `published` ve `updated` aynı 2099 yer tutucusunda. Üretimde konu 20 makalesi/sitemap girdisi yok. Kapak statik varlığı build’e kopyalanır; bu, makalenin yayımlanması değildir.
- Chromium **Pixel 7 dokunmatik emülasyonu**, sekiz dil × **320/390/430 CSS px = 24 kontrol**: yatay sayfa/liste/etiket taşması yok; H1/html lang, üç yerel etiket, alt, tüm görseller, üç soru ve iki aynı dilde ilgili yazı doğrulandı. Her dilde klavye Enter ve dokunma ile menü açma/aynı taslağın başka diline geçiş başarılı. Sekiz dilin kapak ve okuma ekranları ayrıca görsel olarak incelendi. Fiziksel telefon kontrolü değildir.
- İlk 320 px kontrolünde uzun soru tablosu kendi alanında yana kayıyordu. Paylaşılan CSS’i değiştirmeden, yalnızca bu yeni sekiz taslakta üç soruluk numaralı listeye dönüştürüldü. Son 24 kontrol ve ekranlar bu düzeltilmiş sürüme aittir.
- Kaynak, mağaza, gerçek canlı iç yazı, özel dil geçişi ve görsel bağlantıları: **82 benzersiz GET isteği, tamamı HTTP 200**; **48 sayfa içi hedef** mevcut. Gelecekteki makale canonical URL’leri canlıymış gibi denenmedi.
- Yalnızca bellekte adayın yayın alanları değiştirilerek **21 Aralık 10.00Z** simülasyonu: **15 konu / 120 makale**, sekiz yeni sayfada self-canonical, sekiz dil + x-default ve indekslenebilir çıktı. Gerçek kaynaklara yayın alanı değişikliği uygulanmadı. Simülasyon ayrı ignored dizine yazıldı.

Yerel kanıtlar `.rockimals-blog-preview/topic20-readiness-2026-12-14/` altında: `browser.json`, `links.json`, `simulation.json`, 24 ekran görüntüsü ve test log’u. Bunlar özel/ignored çıktılardır; kamu build’ine veya commit kapsamına alınmaz. Önizlemeler `/.rockimals-blog-preview/drafts/near-earth-asteroids-for-kids/{locale}.html` yolundadır ve noindex taşır; özel erişim kontrolü olan bir dış barındırma kurulmadı.

## Kalan operasyon kapıları

Kullanıcının inceleyebileceği hazırlık yerelde tamamlandı. Hazırlık tesliminden sonra kullanıcı 14 Aralık’ta yalnızca konu 20 hazırlığının commit edilip origin/main’e push edilmesini onayladı. Bu Git teslimi `[skip netlify]` içeren tek hazırlık commit’iyle yapılır; sekiz kaynak taslak ve 2099 tarihleriyle korunur, şimdi deploy yapılmaz. Pazartesinin otomatik yayın kapısı Git teslimiyle önceden geçmiş sayılmaz. 18 Aralık cuma hazırlık ve 21 Aralık pazartesi temiz/eşit repo, haftada tek konu, güncel mağaza/ürün, tam test ve gerçek yayın kontrolleri yeniden uygulanır. Ürün değişmişse önce içerik/terim gözden geçirilmeli. Mevcut otomasyon değiştirilmedi veya çoğaltılmadı.
