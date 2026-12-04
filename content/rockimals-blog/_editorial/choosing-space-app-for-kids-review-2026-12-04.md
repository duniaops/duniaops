# Konu 34 — hazırlık ve son inceleme, 4 Aralık 2026

**Karar: içerik paketi HAZIR; yayın yapılmadı.** EN/TR/JA/KO/zh-Hans/FR/DE/ES kaynaklarının tamamı `draft: true`; `published` ve `updated` alanları sözleşmenin `2099-01-01T10:00:00Z` taslak değerinde. Hedef, 7 Aralık Pazartesi 10.00 Europe/London koşullu yayın penceresi. Bu kayıt, gelecekteki yayının veya o saatte çalışmanın garantisi değildir.

Başlangıç: temiz `main`, `origin/main` ile eşit `d7403dca24ea492e3c94ef0ea69f9df09eb16bb3`. Önceden var olan dosyalar değiştirilmedi. Yeni paket tek konuya aittir: sekiz Markdown, brief, görsel/kaynak manifesti, bu inceleme, özgün JPEG ve yeniden üretilebilir Swift çizim kaynağı.

## Editoryal ve ürün incelemesi — GEÇTİ

Brief taslaklardan önce yazıldı. Özgün katkı, yedi satırlı seçim tablosu ve ebeveynle tek görev denemesi. Rakip sıralaması, ölçülmüş başarı/öğrenme etkisi, güvenlik sertifikası veya tıbbi ekran süresi önerisi yok. Ürünün kendi yayıncısı olduğumuz her dilde açıklanıyor. Hayvan hikâyeleri kurmaca olarak ayrılıyor; bir hikâye sahnesi veya finali anlatılmıyor.

4 Aralık'ta UK App Store ve Apple lookup üzerinden iOS 1.5.8 doğrulandı; sürüm tarihi 12 Kasım. Google Play bağımsız olarak açıldı, kurulu Android sürümü doğrulanmış gibi gösterilmedi. Güncel açıklamalardaki sekiz metin dili / altı seslendirme dili ayrımı korundu. KO ve zh-Hans için İngilizce dinleme seçeneği açık; yerel seslendirme veya tüm seslerin ücretsiz olduğu iddia edilmiyor. Fiyat, abonelik kapsamı ve indirme erişimi güncel cihaz/mağaza kontrolüne bırakıldı.

Apple gizlilik etiketleri, Google Veri güvenliği ve içerik derecelendirme yardımları incelendi. Reklamsızlık ve hesapsız kullanım veri işlenmemesine eşitlenmedi. Canlı gizlilik politikası 3 Kasım 2026 tarihli; hizmet işletimi ve tanılama işleme sınırı korunuyor. Mağaza beyanları bağımsız denetim sayılmıyor. Kaynakların tamamı birincil; arama hacmi, ülke sıralaması veya dönüşüm verisi uydurulmadı.

Eski ücretsiz/Plus yazısının sürümüne bağlı ses dili anlatımı yeni rehbere taşınmadı. Bu kapsamda eski yazı veya ortak ürün snapshot'ı değiştirilmedi. İlgili okumalar, her dilde mevcut çevrimdışı rehber ve kâğıt sınıf etkinliği. Politika/destek bağlantıları `?lang=<locale>` kullanıyor; İngilizce platform yardım kaynakları diğer dillerde İngilizce olarak etiketleniyor.

## Dil incelemesi — GEÇTİ

| Dil | İncelenen özel nokta |
| --- | --- |
| EN | Age rating / reading ease; free download / included access; publisher disclosure |
| TR | Yaş derecesi, veri işleme ve çevrimdışı sınırları; doğal ebeveyn hitabı |
| JA | 読む・聞く ayrımı; yaş derecesinden bağımsız kullanım sonucu çıkarılmaması |
| KO | 한국어 ekranın 한국어 음성 anlamına gelmemesi; İngilizce dinleme seçeneği |
| zh-Hans | 简体中文 metin ile 中文旁白 ayrımı; İngilizce dinleme seçeneği |
| FR | Tutarlı vous kullanımı; ücretsiz indirme/erişim ayrımı; kısa tablo hücreleri |
| DE | Tutarlı du/ihr aile hitabı; Alterseinstufung ve Datenschutzerklärung; kısa tablo |
| ES | Tutarlı tú/vosotros aile hitabı; descarga gratuita/erişim ayrımı; kısa tablo |

Başlık, açıklama, yedi satır, gövde, kaynak başlığı/etiketleri, alt metin ve CTA sekiz dilde yazar incelemesinden geçti. Bu AI destekli editoryal incelemedir; bağımsız ana dil editörü onayı yapılmış gibi gösterilmiyor. Açık kritik çeviri sorunu saptanmadı.

## Görsel ve telefon görünümü — GEÇTİ

1200 × 630 özgün kapak açılıp incelendi: gezegen, açık kitap ve kontrol listesi taşıyan üç kart. Uygulama ekranı, karakter, gerçek gökcismi fotoğrafı, ölçek veya güvenlik rozeti değil. Alt metinler gerçek kompozisyonu anlatıyor. Dosya boyutu, SHA-256 ve çizim kaynağı manifestte kayıtlı. Önizlemeye özgü ek panel kullanılmadı; makale gövdesi kendi başına tam.

`playwright-cli 0.1.25` ile izole Chromium mobil oturumu açıldı. Dokunma desteği ve kaba işaretçi doğrulandı. 8 dil × 320/390/430 CSS piksel = **24 durum** geçti: belge ve tablo yatay taşmıyor, yedi tablo satırı, doğru `html lang`, tek H1, yüklenmiş 1200 piksel kapak ve tüm mağaza rozetleri, iki ilgili yazı mevcut. FR/DE/ES tablo hücreleri 320 pikselde kaydırma gerektirmemesi için kısaltıldı. Ortak CSS/renderer değiştirilmedi.

Sekiz dil menüsü klavye Enter ve görünür odakla açıldı; sekiz bağlantı içerdiği doğrulandı. Sekiz dokunmalı dil geçişinde aynı taslak konunun JA/TR sürümü açıldı. Her dilin üst bölüm, tablo ve alt bölüm ekran görüntüsü alındı; görsel inceleme yapıldı. İlk gezinmelerdeki iptal edilen yerel rozet istekleri tekrar yüklenerek doğrulandı; son 24 ölçümde eksik görsel yok. JA/KO karma yazı tiplerinin ilk boyama görüntüleri, font yüklemesi ve yeniden boyama sonrası tekrar incelendi; Rockimals başlığı eksiksiz görünüyor.

Bu, tarayıcıda mobil **emülasyondur**; fiziksel iPhone/Android, VoiceOver/TalkBack veya bağımsız kullanıcı testi yapılmadı. Yeni akış, form veya etkileşim kodu eklenmedi. `web-design-guidelines` kontrolünde yeni içerik için engelleyici bulgu saptanmadı.

## Bağlantı, SEO ve üretim eşliği — GEÇTİ

Sekiz özel önizleme `noindex,nofollow` içeriyor; yalnızca 127.0.0.1 sunucusu üzerinden açıldı, sunucu `no-store` ve `X-Robots-Tag: noindex,nofollow` gönderiyor. Önizlemelerin tekilleştirilmiş **62 bağlantısı HTTP 200** döndürdü. Yedi birincil kaynak ayrıca canlı GET ile 200 olarak doğrulandı. Dış bağlantılar bilgi okumasıdır; yayın veya veri gönderimi yapılmadı.

İzole, ignored çıktı klasöründe yalnızca bellek içindeki kopyalarda 7 Aralık 10.00 tarihli yayın simülasyonu yapıldı. Sekiz üretim gövdesi özel önizlemeyle eşit; self-canonical, 8 dil + x-default alternate ve iki ilgili yazı doğrulandı. Gerçek manifest **12 konu / 96 yazı**; simülasyon **13 konu / 104 yazı**. Gerçek sitemap yeni sekiz URL'yi içermiyor, simüle sitemap içeriyor. Gerçek kaynaklarda yayın alanı açılmadı.

## Testler — GEÇTİ

- `npm run check:rockimals-blog`: 104 kaynak, 12 yayımlanabilir paket; geçerli.
- `npm run preview:rockimals-blog-drafts`: sekiz özel taslak.
- Son metin/bağlantı düzeltmelerinden sonra tam `npm test`: **62 test, 0 hata**, build ve site denetimi başarılı; **475 genel dosya**, bozuk iç bağlantı yok.
- Yeni kapak boyutu/hash'i ve sekiz metnin hash'i ayrıca kayıtlı. `git diff --check` geçti; sekiz kaynak ve kapak/çizim hash’i yeniden doğrulandı.
- Ortamın mevcut npm yapılandırma uyarısı testleri engellemedi; bağımlılık veya yerel kimlik bilgisi değiştirilmedi.

Yerel kanıtlar `.rockimals-blog-preview/choosing-space-app-for-kids-review-2026-12-04/` altında: `browser.json`, `links.json`, `sources.json`, `simulation.json` ve ekran görüntüleri. Bu klasörler public build'e girmez. Git'e giren manifest, aynı içeriğin kalıcı hash ve sonuç özetini tutar.

## Yayın öncesi kalan operasyon

İçerik hazırlığı tamamlandı; commit/push/deploy bu inceleme anında yapılmadı. Konu 34 hazırlığının açık Git yetkisiyle commit edilip `origin/main` ile eşitlenmesi gerekir; aksi halde pazartesi otomasyonunun temiz çalışma ağacı kapısı karşılanmaz. Hazırlık commit'i yayın başlatmamalı (`[skip netlify]`). Pazartesi runbook'un güncel fetch, haftalık tempo, kaynak, test ve canlı doğrulama kapıları yeniden uygulanmalı. Makine ve Codex açık olmalı; o gün başarı gerçekleşmeden yayımlandı denmemeli.

Bağımsız dil editörü/fiziksel cihaz incelemesi yapılmadığı açıkça kayıtlıdır; bu inceleme kapsamında açık kritik içerik sorunu yok. Sonraki editör veya ürün güncellemesi yeni bir sorun ortaya çıkarırsa yayın kapısı yeniden değerlendirilir.

## Kullanıcı görsel geri bildirimi sonrası revizyon — GEÇTİ

4 Aralık'ta kullanıcı kapağın kalitesini artırmamızı, alttaki indirme bağlantılarını ortalamamızı ve üç görselin altına her dilde birer kelime eklememizi istedi. Bu bölüm yukarıdaki ilk hazırlığın görsel/arayüz ve test sonuçlarını günceller; yayın izni veya commit/push onayı değildir.

- İlk düz AppKit kapağı referans olarak korundu. Built-in `image_gen` düzenlemesiyle daha ayrıntılı kâğıt kesme dokusu, katmanlı kitap sayfaları, gezegen halkası ve yumuşak gölgeler içeren `cover-paper.jpg` üretildi. Son web çıktısı **1200 × 630 / 246.941 bayt**. Nihai hash, referans hash'i, üretim yöntemi ve tam prompt asset manifestinde. Yeni görsel de uygulama ekranı, bilimsel ölçek, karakter sahnesi veya güvenlik sertifikası değil.
- EN Explore/Read/Choose; TR Keşfet/Oku/Seç; JA 探検/読書/選択; KO 탐험/독서/선택; zh-Hans 探索/阅读/选择; FR Explorer/Lire/Choisir; DE Entdecken/Lesen/Wählen; ES Explorar/Leer/Elegir eklendi. Üç kelime rastere gömülmedi: `imageLabels` alanından anlamsal HTML `figcaption` olarak her kartın altında gösteriliyor. Kapak alt metinleri, kartların anlamını açıklamayı sürdürüyor. Alanı kullanmayan mevcut yazıların kapağına etiket eklenmiyor.
- Eksik etiket setini reddetme, Markdown'dan manifestte yerel kelimeleri koruma ve HTML'de güvenli biçimde gösterme davranışları önce başarısız testlerle doğrulandı, ardından uygulandı. Alan sözleşmesi belgelendi. İlk sabit kapak oranının etiketi kesmesi tarayıcı ölçümüyle bulundu; yalnızca etiketli kapaklarda yükseklik doğal içeriğe göre büyüyor.
- Sağa kaymanın nedeni çift mağazalı çubukta `margin-left:auto` idi. 390 piksel öncesi ölçümde düğme grubu **56 CSS piksel** sağdaydı. Düzeltme yalnızca blogun `--inline` çubuğunu ortalar ve yatay dolguyu eşitler; ürün sayfalarındaki kapatılabilir sabit çubuk yerleşimi değiştirilmedi. Blog için ayrı CSS sürüm anahtarı kullanıldı. İlk tam testte ortak sürüm anahtarının ürün sayfası kaynak eşliği denetimini durdurması, bu kapsam ayrımıyla giderildi; kaynak eşliği kontrolü zayıflatılmadı.
- Son mobil doğrulama: **8 dil × 320/390/430 = 24 durum**, doğru üç etiket, kesilme/taşma yok, tüm görseller yükleniyor, dokunma desteği etkin; her durumda düğme grubu merkez hatası **0 CSS piksel**. 1280 piksel geniş görünümde kapak/etiketler ve mobil çubuğun gizli oluşu kontrol edildi. Son kapak görüntüleri fontlar yüklendikten ve boyama tamamlandıktan sonra tekrar alındı.
- Son `npm test`: **65 test, 0 hata**; build ve **476 genel dosya** doğrulaması geçti. `git diff --check` geçti. İzole simülasyonda sekiz üretim kapağı/etiketi ve makale gövdesi önizlemelerle eşit. Gerçek manifest hâlâ **12 konu / 96 yazı**; konu 34'ün sekiz kaynağı da taslak.

Revizyon kanıtları aynı ignored inceleme klasöründeki `visual-revision.json`, `visual-production-parity.json`, `*-final-cover.png`, `*-centered-cta.png` ve son test günlüğüdür. `tdd`, `i18n-and-localization`, `codebase-design`, `playwright-cli` ve `web-design-guidelines` inceleme çerçeveleri uygulandı. Fiziksel cihaz veya bağımsız ana dil incelemesi yapılmış gibi gösterilmedi. Ortak blog dosyalarındaki bu yetkili düzeltmeler yerelde tutuldu; başka çalışmaların dosyaları değiştirilmedi. Commit, push ve deploy yapılmadı.

## Kart üstü oyun etiketi revizyonu — GEÇTİ

Kullanıcı devamında alt şerit yerine görselin üzerinde, çocuklara hitap eden oyun havasında bir font istedi. Son kapak artık `cover-cards.jpg` (**1200 × 630, 191.499 bayt**). Yerel etiketlere temiz alan açmak için önceki kapağın kart altlarındaki altı soluk dekoratif çizgi built-in imagegen ile kaldırıldı; anlamlı kontrol listesi çizgileri, kitap ve gezegen korundu. Önceki kapaklar referans olarak saklandı. Son düzenleme promptu, referans ve çıktı hash'leri manifestte kayıtlı.

Yerel kelimeler ayrı footer bandında değil, her kartın altındaki boş alanın üzerinde duruyor. Fredoka 700 ve yuvarlak CJK yedekleri, koyu petrol rengi yazı, sıcak altın çıkartma zemini ve dış kartlarda hafif eğim kullanıldı. Metin hâlâ gerçek HTML `figcaption` içeriği; resme gömülmedi, dil değişiminde doğru üç kelime korunuyor. Önceki sabit oran istisnası kaldırıldı: figür yeniden yalnızca görsel yüksekliğinde, ek şerit yok. Etiketler tıklanabilir eylem değildir.

Tarayıcıdaki önceki görünüm önce hata verdi: caption görsel altında ve `position:static` idi. Düzeltmeden sonra **8 dil × 320/390/430 = 24 durum** geçti: üç doğru kelime, etiketler kartların içinde, taşma veya kesilme yok, görsel dışında ek şerit yüksekliği yok, dokunma emülasyonu açık. Her dilde indirme çubuğu ortası da yeniden kontrol edildi. 1280 piksel görünüm ve tüm yerel kapaklar görsel olarak incelendi. Kanıt: `overlay-review.json`, `*-overlay-cover.png`, `tr-overlay-wide.png`.

Son tam `npm test`: **65 test / 0 hata**, **477 genel dosya** ve bozuk bağlantısız build. Sekiz kaynak taslak kalıyor; yeni konu public manifeste alınmadı. Bağımsız fiziksel cihaz veya ana dil onayı iddia edilmiyor. Commit, push ve deploy yapılmadı.

## Son görsel onayı ve Git yetkisi — 4 Aralık 2026

Kullanıcı son kart üstü etiket görünümünü “Güzel, böyle kalsın” diyerek onayladı; yazının hazırlığı ve bu görsel düzenlemeleri için commit ve `origin/main` push yetkisini açıkça verdi. Sekiz yazı taslak kalacak; deploy yapılmayacak. Önceki bölümlerdeki commit/push bekleme notları bu yeni yetkiden önceki inceleme anlarını anlatır.

Ortak kapak etiketi/indirme hizası desteği ve konuya ait sekizli hazırlık paketi ayrı, geri alınabilir commitler olarak kaydedilir. İkisinde de `[skip netlify]` kullanılır. Kapsam dışı dosya, önizleme çıktısı, yerel test günlüğü veya kimlik bilgisi commit'e girmez. Başlangıçta `main` ve fetch sonrası `origin/main`, `d7403dca24ea492e3c94ef0ea69f9df09eb16bb3` üzerinde eşit; staging boştur. Son 65 testlik tam sonuç, kaynak/görsel hash'leri ve sekiz taslak bayrağı tekrar doğrulandı. Gerçek commit hash'leri ve push sonucu sohbetin işlem raporunda bildirilir.

Bu hazırlık yayına açma kararı değildir. Pazartesi runbook'un temiz ve eşit main, güncel kaynak, haftalık tempo ve test kapıları yeniden uygulanır; yalnızca o koşullu çalışma sekiz dosyanın yayın alanlarını değiştirebilir.
