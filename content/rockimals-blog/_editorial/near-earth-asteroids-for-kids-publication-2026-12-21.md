# Konu 20 — 21 Aralık 2026 yayın kararı

Kanonik plandaki en eski açık devam kararı, “Dünya’ya yakın asteroit ne demektir?” başlıklı konu 20. Pazartesi 10.00 Europe/London otomasyonu 09.58.45’te tetiklendi. Ön kontrollerin ardından sekiz yazının ortak kaynak yayın zamanı **2026-12-21T10:00:55.356Z** olarak kaydedildi. Kullanıcının haftalık koşullu yayın yetkisi bu planlı çalışmayı kapsar. Canlıya geçiş zamanı Netlify kaydından doğrulanır.

- Fetch ve uzak ref kontrolünde temiz main ve origin/main `d7396cb1f1110e092595861cf2a3a8258722d3fe` commit’inde eşitti. Önceki kaynak manifesti ve canlı sitemap 14 konu ve 112 makale içeriyordu. Bu Londra haftasında yeni bir konu yoktu ve sekiz aday URL HTTP 404 döndürdü.
- [Brief](near-earth-asteroids-for-kids-brief.md), [inceleme](near-earth-asteroids-for-kids-review-2026-12-14.md) ve [varlık kaydı](near-earth-asteroids-for-kids-assets.json) kontrol edildi. Sekiz kaynak ve 1200×630 kapak hash’leri hazırlık kaydıyla eşleşti. Açık kritik içerik veya dil sorunu bulunmadı. Yazar incelemesi ve telefon emülasyonu kayıtta belirtilen kapsamdadır. Bağımsız dil editörü ve fiziksel cihaz kabulü yapılmadı.
- App Store iOS 1.5.9 ve Google Play’in güncel kullanım açıklaması kontrol edildi. Android mağaza metni, kurulu Android sürümü hakkında kanıt sağlamaz. Kaynaklar, aynı dilde iç yazılar ve mağaza hedefleri dahil 41 bağlantı HTTP 200 döndürdü.
- `npm run check:rockimals-blog` ve sekiz özel önizleme geçti. Pixel 7 dokunmatik emülasyonunda 320, 390 ve 430 CSS pikselde 24 kontrol tamamlandı. Başlık, dil, görseller, etiketler, soru listesi ve dil geçişleri doğrulandı.
- Sekiz yazıda `draft`, `published` ve `updated` alanları güncellendi. İncelenen metin, görsel, alt metin, etiket, CTA ve diğer alanlar hazırlıkla eşleşiyor.
- Node 24.24.0 ile `npm test` 67 başarılı test ve 508 üretim dosyasıyla tamamlandı. Üretim manifesti 15 konu ve 120 makale içeriyor. Sekiz yeni sayfanın canonical adresi, dil alternatifleri, ilgili yazıları, sekiz indeks ve sitemap kontrol edildi. Sitemap toplamı ayrıca sekiz blog indeksi ve sekiz günlük sayfayı içerir.

Özel doğrulama kanıtları `.rockimals-blog-preview/topic20-publication-2026-12-21/` altında tutulur. Üretim teslimi, push sonrası Netlify deploy kimliği ve sekiz canlı sayfa doğrulamasıyla bu sohbette raporlanır. Program ölçümü [033](../../../specs/033-rockimals-blog-conversion-measurement.md) ve [034](../../../specs/034-rockimals-blog-weekly-publishing-readiness.md) kayıtlarındaki 4, 8 ve 13. hafta tanımlarını izler. Erişilemeyen sonuçların durumu bilinmiyor olarak kalır.

| Dil | Yayın adresi |
| --- | --- |
| en | https://rockimals.duniaops.com/blog/what-does-near-earth-asteroid-mean |
| tr | https://rockimals.duniaops.com/tr/blog/dunyaya-yakin-asteroit-ne-demek |
| ja | https://rockimals.duniaops.com/ja/blog/chikyuu-kinbou-shouwakusei-imi |
| ko | https://rockimals.duniaops.com/ko/blog/geunjigu-sohaengseong-tteut |
| zh-Hans | https://rockimals.duniaops.com/zh-Hans/blog/jin-di-xiao-xing-xing-shi-shen-me |
| fr | https://rockimals.duniaops.com/fr/blog/asteroide-proche-terre-definition |
| de | https://rockimals.duniaops.com/de/blog/erdnaher-asteroid-was-bedeutet-nah |
| es | https://rockimals.duniaops.com/es/blog/asteroide-cercano-tierra-que-significa |
