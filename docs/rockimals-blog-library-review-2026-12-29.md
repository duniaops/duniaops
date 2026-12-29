# Rockimals keşif kitaplığı — 29 Aralık 2026

Kullanıcı `/tr/blog` listesini kitap hissi veren, gezinmesi kolay ve eğlenceli bir görünüme dönüştürmemizi istedi. Ortak indeks şablonu sekiz dilde güncellendi. Tasarım yereldir; canlı siteye deploy yapılmadı.

## Görünüm ve gezinme

Son yayımlanmış yazı, krem renkli iki sayfalı açık kitap ve yıldızlı ayraçla öne çıkar. Renkli kategori ayraçları yalnız mevcut raflara gider; yerel yazı sayıları gösterilir. Kartlar sırtı ve sayfa kenarları görünen kitaplar gibi düzenlenir. Mevcut yerel kapak etiketleri, bulunduğu yerlerde kapakların üzerinde korunur. Kitaplık kaydırılan kategori sütunları yerine tam genişlikte raflar kullanır: masaüstünde üç, tablette iki, telefonda bir kitap sütunu.

Üstteki “Bir raf seç” bağlantısı içindekilere atlar. Raf gezinmesi kaydırırken erişilebilir kalır; bölüm başlıkları sabit gezinmenin altında gizlenmez. Her rafta içindekilere dönüş vardır. Bağlantılar gerçek `a` ve hash hedefleridir; yeni JavaScript veya bağımlılık eklenmedi. Dil menüsü mevcut yerel blog indeksine, kitap açma bağlantısı gerçek yayımlanmış makaleye gider. Konu 22 taslakları listelenmez.

Girişte tek seferlik **0,9 saniyelik** kitap hareketi, kitap/düğme üzerinde hafif etkileşim tepkileri vardır. Sürekli otomatik döngü yoktur. `prefers-reduced-motion` açıkken giriş animasyonu ve geçişler kapanır. Odak görünürlüğü, yerel dil, semantik başlık sırası ve telefon dokunma hedefleri incelendi. Telefon görünümünde marka bağlantısının erişilebilir adı korundu.

## Doğrulama

Mevcut `renderRockimalsBlogIndex` sınırında, yalnız mevcut raflara çalışan kategori bağlantılarının sekiz dilde üretildiğini kontrol eden regresyon testi önce başarısız çalıştırıldı, ardından geçti. Önceki tasarıma bağlı CSS/sütun kontrolleri yeni raf düzeninin davranışı ve hareket azaltma sözleşmesiyle güncellendi.

Pixel 7 dokunmatik emülasyonunda sekiz dil, 320/390/430 CSS piksel: **24 görünüm kontrolü**. Yatay taşma, kırpılan kapak etiketi veya 44 pikselden küçük kategori düğmesi bulunmadı. Sekiz dilde kategoriye klavyeyle atlama, içindekilere dokunarak dönüş, yazı açma ve dil değiştirme geçti. Hareket azaltma ve normal hareket durumları kontrol edildi. Türkçe 1280 CSS piksel masaüstü ve 390 piksel telefon ekranları görsel olarak incelendi. Fiziksel cihaz veya ekran okuyucu testi yapılmış sayılmaz.

Tam `npm test`: **68 başarılı, 0 hata**, **521 public dosya**. Üretim manifesti 16 konu/128 makale. Canonical/hreflang ve route/sitemap sözleşmesi mevcut testlerle doğrulandı. Kanıtlar `.rockimals-blog-preview/topic22-readiness-2026-12-29/` altında. Commit, push ve deploy yapılmadı.

Yerel önizleme: `http://127.0.0.1:8097/tr/blog`. Yerel sunucu kapanırsa bağlantı kullanılamaz; bu adres üretim yayını değildir.

## Git teslimi

Kullanıcı 29 Aralık’ta yerel önizlemeyi inceledikten sonra kitaplık düzenlemelerinin ve konu 22 hazırlığının commit edilip origin/main’e gönderilmesini onayladı. Kitaplık şablonu, CSS’i, regresyon testleri ve bu inceleme kaydı bağımsız bir commit olarak `[skip netlify]` ile teslim edilir. Konu 22 paketi ayrı hazırlık commit’idir. Bu teslim üretim deploy’u veya taslakların yayımlanması değildir.
