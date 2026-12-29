# Konu 22 brief’i — 29 Aralık 2026

**Başlık:** Bugünün asteroit listesi neden yarın değişir? **Anahtar:** `why-asteroid-lists-change`. **Hedef:** 4 Ocak 2027 Pazartesi 10.00 Europe/London, koşullu. Kullanıcı sıradaki konunun seçilip hazırlanmasını istedi. Sekiz kaynak `draft: true`, `published` ve `updated` ortak 2099 yer tutucusunda kalır. Bu karar yazımdan önce kaydedildi; commit/push/deploy bu hazırlığın kapsamında değil.

## Seçim, okur ve ayrı fayda

Konu 21 kullanıcı talimatıyla 29 Aralık’ta sekiz dilde yayımlandı. Yeni konu, gözlemin nasıl toplandığından bu bilgiyle hazırlanan listenin nasıl okunacağına geçer. Ebeveyn ve çocuk “Dün gördüğümüz isim neden bugün yok?” sorusunu birlikte yanıtlayabilir. Havuz ID’si tek başına sıra gerekçesi değildir. Konu 20 yakın geçiş sınıfını, 21 gözlem yöntemini, 30 çevrimdışı hazırlığı anlatır; bu yazı tarih aralığı, güncellenen tahmin ve görüntülenen verinin kaynağını ayırır. Yeni günlük canlı liste veya ürün kullanım kılavuzu oluşturmaz.

Özgün örnek: Üç kâğıt kartta hayalî üç ziyaretçi ve farklı günler. İki günlük pencere bir gün ilerletilir; pencere dışında kalan kart çıkar, sonraki günün kartı girer. Ayrı bir kartın tahmini saati yeni ölçüm notuyla değiştirilir. Böylece liste filtresi ile bilgi güncellemesinin farklı işlemler olduğu görülür. Bunlar gerçek gökcismi, tahmin, saat dilimi veya çarpışma hesabı değildir.

## Bilim kaynakları ve sınırlar

- [JPL CAD dokümantasyonu](https://ssd-api.jpl.nasa.gov/doc/cad.html): Başlangıç/bitiş tarihi ve uzaklık gibi seçimler listedeki karşılaşmaları sınırlar. Bu bilim servisi Rockimals’ın birebir sorgu sözleşmesi gibi sunulmaz. CAD takvim zamanı TDB’dir; UTC veya telefon saatiyle eşitlenmez.
- [CNEOS belirsizlik açıklaması](https://cneos.jpl.nasa.gov/ca/neo_ca_info.html): Yeni gözlemler ve güncellenen yörünge çözümleri yakın geçiş tahminini değiştirebilir. Her ek ölçümün her değeri mutlaka değiştirdiği veya kesinleştirdiği söylenmez.
- [CNEOS yörünge açıklaması](https://cneos.jpl.nasa.gov/orbits/intro.html): Hesaplar gözlem kümelerini kullanır. Liste değişmesi tek başına cismin birden yön değiştirmesi anlamına gelmez.
- [ESA liste açıklaması](https://neo.ssa.esa.int/objects/help): Sayfanın tarih/saat tanımı okunur. Bir servisin zaman standardı tüm sayfalara genellenmez.

Çarpışma olasılığı, risk listesi, güncel tehlike değerlendirmesi veya belirli gerçek asteroit için tahmin kapsam dışı. Daha çok satır daha çok tehlike demek değildir; yakın geçiş listesi tek başına risk değerlendirmesi sağlamaz. Gerçek güncel sayılar gövdeye gömülmez.

## Ürün kanıtı

29 Aralık’ta doğrulanan herkese açık iOS sürümü 1.5.11’dir; yayın tarihi 27 Aralık. Güncel App Store/Google Play metni ve yayımlanmış çevrimdışı rehber, gerçek veri ile örnek verinin ayrılmasını destekler. Yerel oyun reposundaki `lib/data/neows_client.dart`, `lib/data/models/asteroid_feed.dart`, `lib/data/fallback_asteroids.dart` ve `lib/features/radar/todays_visitors.dart` yalnızca teknik bağlamdır; geliştirme kodu mağazadaki sürümün ekran veya zamanlama kanıtı sayılmaz. Otomatik gece yarısı yenileme, anlık senkron, tüm asteroitlerin listelenmesi, sabit ziyaretçi sayısı veya sürümle doğrulanmamış düğme/etiket vaat edilmez. Kurulu Android sürümü bilinmiyor.

Ürün çağrısı: Bir yetişkinle görünen tarih ve veri açıklamasına bak; örnek gökyüzünü bugünkü canlı liste diye okuma. Dış bilim bağlantıları ebeveyn kapısındadır. Uygulamanın hayvanları kurgu çizimleridir. Ücret, bölüm açma ve animasyon yenilikleri bu yazının konusu değildir.

## Dil ve görsel

29 Aralık sınırlı arama incelemesinde EN/TR/JA/KO/zh-Hans/FR/DE/ES sorguları tarih aralığı, yakın geçiş tablosu ve yörünge güncellemeleri etrafında sonuç verdi. Sonuçlarda güncel sayı listeleri ve tehlike başlıkları da bulunuyor; burada zamana dayanıklı okuma etkinliği tercih edilir. Sayısal arama hacmi, konuya özel Search Console talebi ve trafik artışı doğrulanmadı. Önceki 5 Aralık ölçümü bu başlığın talep kanıtı değildir. Özgün açı, liste penceresi ile güncellenen tahmini ayrı kâğıt hareketleriyle göstermektir.

Terimler: EN date window / updated estimate / sample; TR tarih aralığı / güncellenen tahmin / örnek veri; JA 対象期間 / 予測の更新 / サンプル; KO 조회 기간 / 예측 갱신 / 예시 데이터; zh-Hans 日期范围 / 更新的预测 / 示例数据; FR période / prévision mise à jour / données d’exemple; DE Zeitraum / aktualisierte Vorhersage / Beispieldaten; ES intervalo de fechas / predicción actualizada / datos de ejemplo. Yörünge tahmini ile cismin gerçek yolu birbirine karıştırılmaz.

Konuya özel 1200×630 kâğıt katmanlı kapak: tarih kartları, gözlem teleskobu, yıldızlı veri sayfaları. Üç sembol gerçek ekran değildir. Görselde yazı bulunmaz; yerel birer kelimelik oyuncu etiketler mevcut HTML katmanında verilir. Sekiz dilde ayrı alt metin ve etiket hazırlanır. Ürün karakteri veya doğrulanmamış ekran çizilmez.

İç bağlantılar: konu 21 takip, konu 20 yakın geçiş ve konu 30 çevrimdışı rehberi, aynı dilde. İlgili yazı kartları 21 ve 30. Mevcut yerel mağaza CTA sistemi korunur. Önizlemelerde başlık, kaynak, alt metin, CTA, dil menüsü ve 320/390/430 piksel telefon görünümü kontrol edilir. İnceleme AI destekli; bağımsız ana dil editörü veya fiziksel cihaz incelemesi yapılmış gibi sunulmaz.

## Ölçüm ve teslim

Yayımlanmadan önce tam sekizli paket simülasyonu ve `npm test` gerekir. Hazırlıkta üretim manifesti 16 konu/128 makalede kalmalı, yeni sekiz kaynak sitemap ve indekslerden dışlanmalı. 4/8/13. hafta ölçümleri [033](../../../specs/033-rockimals-blog-conversion-measurement.md) ve [034](../../../specs/034-rockimals-blog-weekly-publishing-readiness.md) sözleşmesini izler: yerel sorgu/gösterim, ilgili yazı ve mağaza ilgisi mevcut ölçüm sınırlarıyla değerlendirilir; eksik veri bilinmiyor kalır. Yayın öncesinde güncel kaynak, mağaza, temiz/eşit repo ve haftalık sınır yeniden doğrulanır.
