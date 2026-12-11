# Seslendirme dilleri — 7 Aralık 2026 bakım incelemesi

**11 December update:** This is a historical preparation record. [The 1.5.9 maintenance review](product-access-maintenance-2026-12-11.md) and [topic 19 revalidation](asteroid-speed-for-kids-review-2026-12-11.md) now govern current product access.

## Kapsam ve kanıt

`rockimals-free-vs-plus` ve `rockimals-getting-started` rehberlerinin EN/TR/JA/KO/zh-Hans/FR/DE/ES sürümleri: toplam 16 mevcut yazı. Bu bir içerik bakım çalışmasıdır; yeni haftalık konu veya yeni yayın değildir. Değişiklikler yereldir; bu kayıt commit, push veya deploy gerçekleştiğini söylemez.

7 Aralık'ta [App Store](https://apps.apple.com/gb/app/rockimals-kids-space-stories/id6792505608) açıklaması ve sürüm geçmişi iOS **1.5.8** / 12 Kasım sürümünü; [Google Play](https://play.google.com/store/apps/details?id=com.duniaops.rockimals) açıklaması aynı ses kapsamını doğruladı. Google Play'in görünen güncelleme tarihi 11 Kasım; bu tarih kurulu Android sürüm numarası değildir. Uygulama reposunun geliştirme sürümü canlı kanıt olarak kullanılmadı. Bu incelemede uygulama kurulumu, ses dinleme veya fiziksel cihaz kabulü yapılmadı.

- Seslendirme İngilizce, Türkçe, Almanca, Fransızca, İspanyolca ve Japonca: altı dil.
- Korece ve basitleştirilmiş Çince okurları için İngilizce dinleme seçeneği var; bu iki dilde yerel seslendirme yok.
- Yeni kurulum başına **tüm ses dilleri arasında toplam bir** ücretsiz sesli bölüm. Dil başına bir hak değildir; günlük yenilenmez. Diğer sesli bölümler Plus gerektirir. Bu hak toplam 10 ücretsiz okuma bölümünden ayrıdır.
- Plus etkin olduğu sürece mevcut seslendirmeleri kapsar. Çevrimdışı ses için önceden bağlantıyla indirme ve uygun erişim hakkı gerekir; eski başlangıç rehberinin bu koşulu korundu.

10 ücretsiz okuma / günde en fazla üç yeni ücretsiz bölüm, bütün planlarda hayvan başına günde en fazla bir yeni bölüm, üç dakikalık Dünya Kalkanı ve diğer erişim kuralları korundu. Sabit fiyat, deneme veya bütün gelecek bölümlere anında erişim vaadi eklenmedi. Abonelik yönetimi bağlantıları değişmedi.

## Tarihsel kayıt ve dil kapsamı

Ortak `updated`: **2026-12-07T10:54:57Z**, `reviewedAppVersion`: **1.5.8**. Orijinal `published` değerleri, `draft: false` durumu, URL'ler ve kapaklar korundu. Başlangıç rehberinin 17 Ekim / iOS 1.5.0 ekran akışı incelemesi tarihsel kapsamıyla kaldı; her dilde yeni not yalnızca ses bilgisi bakımını ayırır, bütün ekranların 1.5.8'de yeniden test edildiği iddia edilmez.

İki eski brief'in aşağıdaki tarihli açıklamaları ve `product-reference.json` içindeki 17 Ekim snapshot'ı tarihsel kanıttır; güncel ses kapsamı için bu kayıt önceliklidir. Genel ürün snapshot'ının tamamı yeniden onaylanmadı.

Sekiz dilin başlık, metin, ses dilleri, ücretsiz hak ayrımı, alt/CTA ve bağlantıları yazar tarafından karşılaştırıldı. AI destekli hazırlık/inceleme; bağımsız ana dili editörü veya gerçek ses kalitesi onayı olarak sunulmaz. Açık kritik olgusal/çeviri sorunu saptanmadı; bağımsız dil incelemesi takip fırsatıdır.

## Doğrulama

- Tam `npm test`: **65 test, 0 başarısız; 486 public dosya**, build ve route kontrolleri geçti. Mevcut manifest **13 konu / 104 yazı**; sekiz yeni hız taslağı üretim dışında. Log: `/tmp/rockimals-20261207-final-check.log`.
- Dokunma etkin Chromium telefon emülasyonu: bu 16 sayfanın her biri 320/390/430 CSS px'de açıldı (**48 bakım kontrolü**). Dil/H1, yüklü görseller, sayfa taşması ve ses dilleri kontrol edildi. Bunlar fiziksel telefon testleri değildir.
- Yeni taslakla birlikte 24 sayfanın 112 benzersiz bağlantısına GET yapıldı; tamamı HTTP 200. İç başlık bağlantıları da kontrol edildi. Sonuç, canlı bakım deploy'u doğrulaması değildir.
- Özel yerel kanıt: `.rockimals-blog-preview/asteroid-speed-for-kids-review-2026-12-07/{browser.json,links.json}` ve 16 `*-audio.png` ekranı. Ham özel ölçüm verileri Git kapsamına alınmaz.
- Türkçe bakım önizlemeleri: [Ücretsiz/Plus](http://127.0.0.1:8098/tr/blog/rockimals-ucretsiz-mi), [Başlangıç](http://127.0.0.1:8098/tr/blog/rockimals-nasil-oynanir). Yerel sunucu gerekir.

## Sonraki adım

Bu bakım henüz canlıda değildir. Hazırlık incelemesinden sonra kullanıcı bu sohbette commit ve origin/main push işlemini onayladı; deploy onaylanmadı. Her iki hazırlık/bakım commit mesajında `[skip netlify]` kullanılacak. Git ve Netlify sonucu işlem sonrasında sohbette doğrulanır. Bakım yeni konu kotasını kullanmaz; 7 Aralık haftasının tek yeni konusu 34 olarak kalır.
