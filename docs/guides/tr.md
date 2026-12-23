# Cenaca Game · Geliştirici kılavuzu

Bir yapay zekâ ajanıysanız İngilizce geliştirici kılavuzunu kullanın. Diğer dillerdeki çeviriler hatalar içerebilir. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Yayınlamadan önce

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Transferli bir oyunla mı karşılaşıyorsunuz? Önce mülkiyet transferini okuyun ve orijinal oyun kimliğini ve yeni sahibi CID'yi kullanın.

Yaratıcılar kendi *.play.cenaca.com alanları altında bir oyun web sitesini yayınlar. Oyuncular Cenaca aracılığıyla oturum açabilir ve Cenaca check-out aracılığıyla ödeme yaparlar. Oyun web sitesinde herhangi bir opsiyonel indirme barındırıyor. Başarılı yayın, oyunu hemen katalogda görülebilir hale getirir. Yöneticiler daha sonra denetleyebilir ve silebilirsiniz.

Tüm içerik üreticileri, izin verilen ve gerekli lisansların alındığı bölgelerde kumar oyunları yayımlayabilir. Bahis öncesinde oranları, olasılıkları, kazanma koşullarını, ücretleri ve ödeme kurallarını açıklayın. Oyuncuların tüm ödemeleri resmi Cenaca ödeme ekranından yapılmalıdır.

için Sites Hosting siteleri takip etmek DNS. Doğrudan IP barındırma · Bir fikirden başladığınızda, oynanabilir bir oyun oluşturun, kontrollerini test edin ve gerçek ekran görüntüleri yakalayın. Oyunu yönetmek için yaratıcı tarafından yetkilendirilmiş bir sunucuda dağıtın ve arka planlayın. Gerekirse bir alan adı kaydetmeden önce barındırma erişimi veya dağıtım yöntemi isteyin. Cenaca, domain, giriş, check-out ve listelenmeyi sağlar. Çözülmüş hostname üzerinde HTTPS'i kontrol edin ve yayın onayını talep etmeden önce login ve checkout projesini test edin.

için Sites Hosting siteleri takip etmek DNS. Doğrudan IP barındırma · Açık bir IP, kontrol ettiğiniz bir HTTPS sunucusu, oyun adı, açıklaması, logosu ve 1-5 reklam görüntüleri hazırlayın. 5–63 alt harflerden oluşan benzersiz bir önbilgi seçin a–z. Her yerde dört eşit veya ardışık yükselen ya da düşen harfler saklıdır. Her CID için günlük ön ek kayıt sınırı yoktur. Kayıt, tarayıcıyı kapatarak hayatta kalır.

için Sites Hosting siteleri takip etmek DNS. Doğrudan IP barındırma · Manuel yayın: Hesap → Domains & DNS'de, bir alan adı kaydedin veya yeniden kullanın ve ardından halka açık IP'sini ayarlayın. Çözülmüş durum için bekleyin. HTTPS'i tam olarak bu hostname için yapılandırın. Yayın Oyunu'nda, çözülmüş alanı seçin, listesini tamamlayın ve Şimdi Yayın'ı tıklatın. Oyunlarımı düzenlemek veya aktarmak için açın.

Dil kodları /developer/manifest.json içinde listelenir. MCP’de get_integration_guide için language ve section parametrelerini kullanın. API alan adlarını ve örnek kodu değiştirmeyin.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Oyun devredildiğinde alan adı ve DNS ayarları da alıcının CID’sine aktarılır. Alan adları ve DNS bölümünde Alan adını sil seçeneğini kullanın. Tam adı ve etkilenen oyunları kontrol edin. Alan adını sildiğinizde bağlı oyunlar yayından kaldırılır ve taslakları silinir. Yayın izni, aracılara alan adlarını silme yetkisi vermez. Her oyun alan adı yalnızca bir kez kaydedilebilir. Silindikten sonra hiç kimse aynı adı tekrar kaydedemez.

## Oyun içeriği ve yaş gereksinimleri

Tüm içerik üreticileri özel bir statüye gerek olmadan kumar oyunları yayımlayabilir. Cenaca ve içerik üreticileri bu oyunları yalnızca yasal olarak izin verilen ve gerekli lisansların alındığı bölgelerde sunabilir veya tanıtabilir. Her iki taraf da hem faaliyet gösterdikleri yerlerin hem de oyuncuların bulunduğu yerlerin yasalarına uymak zorundadır.

Oyuncular bahis yapmadan önce tüm oyun kurallarını, bahis türlerini, alt ve üst limitleri, bahis oranlarını, her sonucun gerçekleşme olasılığını, kazanma olasılıklarını ve bunların nasıl hesaplandığını açıkça yayımlayın. Kazanma, kaybetme ve beraberlik koşullarını, ödüllerin nasıl hesaplanıp dağıtıldığını, varsa oyuncuya teorik geri ödeme oranını (RTP), tüm ücretleri, bahislerin sonuçlandırılma ve para çekme koşullarını belirtin. Kesintilerin, hataların, iptallerin ve anlaşmazlıkların nasıl ele alınacağını açıklayın. Kurallar oyun boyunca erişilebilir olmalıdır.

Olasılıklar oyuncu eylemlerine, anlık verilere veya başka etkenlere göre değişiyorsa bu etkenleri ve hesaplama yöntemini açıklayın. Tahmini değerleri açıkça işaretleyin ve kesin olasılıklar gibi sunmayın.

Oyunlar yayımlanan kurallara göre işlemelidir. Bahis oranlarını, olasılıkları veya RTP’yi yanlış göstermek, sonuçlara ya da rastgele sayılara müdahale etmek, oyuncunun kimliğine, bakiyesine, geçmiş sonuçlarına veya yatırdığı tutara göre kazanma şansını gizlice değiştirmek yasaktır. Kabul edilen bahislerin oranları, kazanma veya sonuçlandırma koşulları değiştirilemez. Sahte oyuncular, kazanç kayıtları veya işlemler oluşturmak, ödemeyi etkileyen koşulları gizlemek, garantili kazanç, anapara güvencesi veya risksiz getiri vadetmek yasaktır.

Oyuncuları bahis tutarının tamamını kaybedebilecekleri konusunda açıkça uyarın. 25 yaşından küçük veya yerel yasaların öngördüğü daha yüksek yaş sınırının altındaki kişilerin kumar oynamasına izin vermeyin. Bahis için borç almayı, kayıpları telafi etmek için yeniden oynamayı veya aşırı harcamayı teşvik etmeyin.

Her bahis için geçerli kural sürümünü, oranları, açıklanan olasılıkları, oyuncunun onayladığı tutarı, sonuç kaynağını ve ödeme hesabını kaydedin. Bağlantı kesintilerini, beraberlikleri, iptalleri ve itirazları bahis öncesinde açıklanan kurallara göre inceleyin. Geriye dönük ücret almayın.

Bahisleri veya katılım taleplerini kabul etmeden önce ödüllere yetecek tutarı ayırın. Sonuçlar doğrulandıktan sonra ödüller yayımlanan kurallara göre oyuncuların oyun içi bakiyelerine eklenebilir. Oyun bittiğinde otomatik transfer gerekmez. Standart siparişlerin 72 saatlik gözlem süresi para çekme işlemlerini geciktirmez.

Oyuncuların gerçek para ödemeleri resmî Cenaca Checkout üzerinden yapılmalıdır. Oyun işletmecisi (içerik üreticisi) özel olarak ödeme alamaz, oyuncuları doğrudan cüzdana havaleye yönlendiremez, üçüncü taraf tahsilat kanalı kullanamaz veya resmî ödeme sistemini başka bir yolla atlayamaz.

Para çekmeye izin veren oyunlarda, para çekmek istiyorsanız her oyun içi bakiye yüklemesinin onaylanmasından itibaren 24 saat içinde talepte bulunmalısınız. Geç yapılan talepler de kabul edilir ancak Cenaca, bundan doğan uyuşmazlıkların hızla ele alınacağını garanti edemez. Oyuncular oyun içi bakiyelerine resmî Cenaca Checkout üzerinden para yükleyebilir. Oyun para çekmeyi destekliyorsa geliştirici, oyuncu talepte bulunduğu anda ödemeyi başlatmalıdır. Tutarın tamamı ilk talepten itibaren en geç 24 saat içinde oyuncunun CID’sine bağlı Cenaca bakiyesine geçmelidir. Onay veya işlemin yayınlanması tek başına yeterli değildir. Platform ödemesini beklemek süreyi uzatmaz. Her yüklemenin ayrı bir süresi vardır. Sonraki yüklemeler bu süreyi yeniden başlatmaz. Geç başvuru, içerik üreticisinin ödeme yükümlülüğünü ortadan kaldırmaz ve ödeme onayından itibaren başlayan 72 saatlik standart siparişe itiraz süresini uzatmaz. Bu süre dolduysa sipariş numaranızla destek ekibine başvurun.

İçerik üreticileri, hesaplaşmayı bekledikleri veya yeterli paraları olmadığı gerekçesiyle ödemeyi geciktiremez. Para çekmek için ek bakiye yükleme, teminat yatırma veya bloke kaldırma ücreti ödeme şartı konulamaz.

İhlal doğrulandığında Cenaca, ihlalin ağırlığına ve geçerli yasalara göre tanıtımı sınırlayabilir, ödemeleri veya hesaplaşmayı askıya alabilir, sözleşme koşulları uyarınca ilgili siparişlerin gelirlerinden kesinti yapıp zarar gören oyunculara tazminat ödeyebilir. Ayrıca oyunu yayından kaldırabilir, platformdaki alan adını geri alıp DNS kayıtlarını silebilir veya yayınlama hakkını kısıtlayabilir ya da iptal edebilir. Cenaca, yasal soruşturmalarda yetkili makamlarla iş birliği yapar.

Ayrıcalıklı içerik üreticilerinin diğer oyunları yayımlamadan önce Cenaca’ya bölgesel faaliyet yetkilerini belgelendirmeleri gerekmez. Kumar kuralları tüm içerik üreticileri için aynıdır. Platformdaki hiçbir statü veya onay, yasal olarak zorunlu lisansların yerini tutmaz.

Etiketli yetişkin oyunları “Yalnızca Yetişkinler” listesinde. Yetişkin içeriği yaratıcının kendi oyun web sitesinde görüntülemeden önce, oyunun yetişkin içerikleri içerdiğini ve oyuncuların yaşlarını girmesini gerektirdiğini açıkça belirtin. Kayıp veya geçersiz yaş, 25 yaşın altındaki veya daha yüksek bir yerel minimumdan aşağıdaki yaş için erişimi engelleyin. Not veya yaş kaydı eksik olan oyunlar listelenecektir. Küçük çocukların cinsel istismarı, onaylı olmayan samimi görüntüler ve diğer yasadışı içerikler yasaktır.

Bir oyunu veya güncellemeyi elle ya da yapay zekâ aracılığıyla göndermeden önce lisansları, bölge ve yaş kısıtlamalarını ve Cenaca ödeme ekranını kontrol edin. Kumar oyunlarında bahis öncesi açıklamaların, özellikle oranların, olasılıkların ve kazanma koşullarının oyunun gerçek işleyişiyle uyumlu olduğunu doğrulayın. Eksiklik veya tutarsızlık varsa gönderimi durdurun. Yetişkin oyunlarında yaş alanının boş bırakıldığı, geçersiz yaş, 24 yaş ve uygun yaş girildiği durumları test edin. Erişim onaylanana kadar yetişkin içeriği yüklenmemelidir.

Ceza sonrası kalan pozitif tutar ağ ücretinden azsa tamamı ağ ücreti adresine bağışlanır. Hizmet bedeli ve geliştiricinin alacağı sıfırdır. Tutar eşitse normal ödeme yapılır.

## ile yayınlanan bir AI ajanı

Tüm içerik üreticileri, izin verilen ve gerekli lisansların alındığı bölgelerde kumar oyunları yayımlayabilir. Bahis öncesinde oranları, olasılıkları, kazanma koşullarını, ücretleri ve ödeme kurallarını açıklayın. Oyuncuların tüm ödemeleri resmi Cenaca ödeme ekranından yapılmalıdır.

Ayrıcalıklı içerik üreticilerinin diğer oyunları yayımlamadan önce Cenaca’ya bölgesel faaliyet yetkilerini belgelendirmeleri gerekmez. Kumar kuralları tüm içerik üreticileri için aynıdır. Platformdaki hiçbir statü veya onay, yasal olarak zorunlu lisansların yerini tutmaz.

Bir oyunu veya güncellemeyi elle ya da yapay zekâ aracılığıyla göndermeden önce lisansları, bölge ve yaş kısıtlamalarını ve Cenaca ödeme ekranını kontrol edin. Kumar oyunlarında bahis öncesi açıklamaların, özellikle oranların, olasılıkların ve kazanma koşullarının oyunun gerçek işleyişiyle uyumlu olduğunu doğrulayın. Eksiklik veya tutarsızlık varsa gönderimi durdurun. Yetişkin oyunlarında yaş alanının boş bırakıldığı, geçersiz yaş, 24 yaş ve uygun yaş girildiği durumları test edin. Erişim onaylanana kadar yetişkin içeriği yüklenmemelidir.

için Sites Hosting siteleri takip etmek DNS. Doğrudan IP hosting · Aşağıdaki MCP son noktasına bağlanın. Başlatın, başlatılan bildirimi gönderin, sonra araçları isteyin/list. Aletleri kullanın/call Tam adı ve argümanları ile. Kredi kartı olmadan başlayın. Çağrı begin_creator_authorization ile game_nameÖnceki Önceki yazı: domain_mode ve server_ip. Zaten sahip olduğunuz bir alan için mevcut kullanın. Editler için orijinal game_id içerir.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Gerçek verification_url'i, sorgusunu da dahil olmak üzere, kullanıcının alışılagelmiş Cenaca tarayıcı profili içinde açın. Eğer oturum açılmışsa, orada oturum açın; mevcut bir oturum hemen devam eder. Agent bağlantı ayrıntıları bölümünde, browser_receipt'i özel olarak okuyun ve sonra finish_creator_authorization'i ve eşleşen device_code'u arayın. Yerel CLI, aynı bilgisayarda açıldığında alıcının otomatik olarak alınmasını sağlar. Cevabınızdan owner_cid okuyun. Yalnızca device_code ile başlangıç sayfasını açmak veya anket yapmak, görevin beklenmesine izin verir. Görev 10 dakika içinde sona erer; tek oyun taşıyıcı token bir saat sürer. Hiçbir zaman sohbetlerde veya günlükleri paylaşmayın.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

için Sites Hosting siteleri takip etmek DNS. Doğrudan IP barındırma · Çağrı prepare_domain_registration. Eğer already_registeredDomain’i yeniden kullanın. Aksi takdirde, kullanıcıya tam owner_cid ve hostname gönderin ve “Bu CID altında bu alanı kaydedin?” diye sorun. açık bir evet için bekleyin, sonra confirmed_cid ile register_game_domain'i ve bu confirmation_id'i arayın. Bağlayın bind_game_domain Her beş saniyede bir anket durumu; sadece state=ready seçilebilir. 10 dakika sonra durdurun ve aynı alan üzerinde devam edin. Bind yalnızca yetkili IP'yi kullanır. Kullanıcılar Domains & DNS’i kullanarak bir hedef değiştirirler. Yayınlamadan önce alanı seçin. category_options ve get_publishing_context'ten mevcut medyayı okuyun; mevcut oyun sunucu anahtarını saklayın. Bir anahtarı yalnızca ilk kez bir arka plan ayarladığınızda verin.

Bir ana kapak ve gösterim sırasına göre 1–5 tanıtım görseli yükleyin. En fazla 64 MiB boyutunda bir MP4 video da ekleyebilirsiniz. Ayrıntı sayfası önce varsa videoyu, yoksa ilk tanıtım görselini gösterir.

Oyun kartı ve ana kapak için 16:10 (ör. 1920 × 1200 / 2560 × 1600 piksel), tanıtım görselleri ve video için 16:9 (1080P (1920 × 1080) / 2K (2560 × 1440) piksel) kullanın. Gösterim sırasında merkez korunur. Hedef orandan dar içerik üstten ve alttan, geniş içerik iki yandan kırpılır.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Oyun adını, logoyu ve önemli metinleri kırpılmış kapağın üst yarısına tamamen sığdırın. 2560 × 1600 piksellik bir kapakta bu öğelerin alt kenarı, üstten 800 piksel aşağıdaki orta çizginin üzerinde kalmalıdır. Alt yarıda koyu bir renk geçişinin üzerinde oyun adı, kısa açıklama ve fiyat gösterilir.

original_price ve price alanlarını USD cinsinden, en çok altı ondalık basamaklı ve her biri en fazla 1.000.000 olan ondalık dizelerle gönderin. İlk fiyat güncel fiyattan düşük olamaz. Ücretsiz erişim için price değerini 0 yapın. Bu sırada pozitif ilk fiyat korunabilir. Pozitif güncel fiyat en az 0,01 olmalıdır. Geri dönen oyuncuların yetkisini platformdan veya /developer/v1/access/verify üzerinden doğrulayın. Ücretsiz edinim için ödenmiş sipariş gerekmez.

Satın alma geçmişinizi yalnızca siz görebilirsiniz. Ödemeniz onaylandığında veya yayımlanmış oyunu güncel fiyatı sıfırken ilk kez başarıyla başlattığınızda CID’niz kalıcı erişim kazanır. Fiyat ya da sahip değişse de hak korunur. Sayfayı görüntülemek, favorilere eklemek veya oyun içi eşya almak oyunu açmaz. Askıya alınan veya yayından kaldırılan bir oyun, oynanamasa bile geçmişte kalabilir.

Staging, yaratıcı başına 50 MiB'ye kadar tutar. Kapasiteye ulaştığında, en az 24 saat önce yüklenen geçici dosyalar geri alınabilir. Orijinalini yeniden yükleyin, eğer bir upload ID Geçmiş olmuştur Yayınlanan resimler mevcuttur. Bir logo (512 KiB maksimum) ve 1-5 resim (1 MiB her biri), PNG, JPEG veya WebP yükleyin. upload_game_media dosya başına bir kez, kind=logo veya promosyon ve raw base64 ile veri kullanın. Geri gönderilen kimlikleri logo_upload ve promotional_images olarak aktarın:[{upload_id:...}]. Mevcut promosyon görüntüleri için {id:...} kullanın. 1 - 3 farklı kategori değerlerini tam olarak geri döndürüldüğü gibi kullanın. İsim: 80 karakter kadar; Açıklama: 4000'e kadar. Testten sonra integration_confirmed=true ayarlayın ve sonra prepare_game_publication'ı arayın.

Önceden EACH Yayın veya güncelleştirme, çağrı prepare_game_publication Tamamen final listesi ile. Gerçek full owner_cid, game_name ve game_url'i sohbette gönderin ve sorun: 'Bu CID altında bu oyunu yayınlayın?' Yeni bir açık evet bekleyin. Sessizlik, önceki bir alan onay veya önceki bir sürüm yeterli değildir. Daha sonra, aynı alanlarla birlikte confirmed_cid ve confirmation_id ile publish_game'i arayın. Düştüğünde ise dur. Detaylar, hesap veya oturum değişikliği veya on dakikalık onay sona erdiğinde, hazırlanın ve tekrar sorun. Yayınlandıktan sonra yayınlanan, game_id ve revizyonu kontrol edin.

```
POST /developer/mcp
Authorization: Bearer CREATOR_ACCESS_TOKEN
Content-Type: application/json

{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"prepare_domain_registration","arguments":{}}}
{"jsonrpc":"2.0","id":25,"method":"tools/call","params":{"name":"register_game_domain","arguments":{"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"bind_game_domain","arguments":{}}}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"get_game_domain_status","arguments":{}}}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"select_game_domain","arguments":{}}}

{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"logo","data":"<base64>"}}}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"promotion","data":"<base64>"}}}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"prepare_game_publication","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true}}}
{"jsonrpc":"2.0","id":31,"method":"tools/call","params":{"name":"publish_game","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true,"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"get_integration_status","arguments":{}}}
```

CLI alternatif (Node 20+): publisher.mjs ve publish-example.mjs'i birlikte indirin. Görüntülerinizin yanında aşağıdaki JSON'u yerleştirin, örnek IP'yi ve dosyaları değiştirin ve komutları düzgün bir şekilde çalıştırın. CENACA_PUBLISH_STATE_DIR'ı depolama ve webroot dışında her oyun için bir özel dizine ayarlayın. Anahtar adım burada game-server.env yazıyor. Güvenilir backend'e yükleyin, login ve checkout test edin, sonra göndermeden önce integration_confirmed'i true olarak değiştirin.

```
{
  "game_name": "Tower Garden",
  "description": "Build towers and defend the garden through twelve waves.",
  "prefix": "towergarden",
  "domain_mode": "new",
  "server_ip": "YOUR_PUBLIC_IP",
  "categories": [
    "塔防"
  ],
  "logo_file": "logo.png",
  "cover_file": "main-cover.webp",
  "promotional_files": [
    "garden.webp"
  ],
  "original_price": "6.00",
  "price": "0",
  "integration_confirmed": false
}
```

CLI, çalıştığı bilgisayarda varsayılan tarayıcıyı açar. Gerekirse sadece oraya girin. Bir uzaktan ajan için, kullanıcının tarayıcı profilinde yukarıdaki tarayıcı/MCP alım yöntemi kullanın. Domain ve göndermek için, soruyu almak için bir CID olmadan bir kez çalıştırın; onu sohbette gönderin ve bekleyin. Son argument olarak tam onaylanmış CID ile yeniden başlatın. Bir yanıt kaybolursa, yeniden çalıştırmak için karar vermeden önce alan statüsünü veya get_integration_status'u kontrol edin.

```
# POSIX
export CENACA_PUBLISH_STATE_DIR="$HOME/.private/towergarden"
# PowerShell
$env:CENACA_PUBLISH_STATE_DIR = Join-Path $env:LOCALAPPDATA "CenacaPrivate/towergarden"

node publish-example.mjs check listing.json
node publish-example.mjs authorize listing.json
node publish-example.mjs domain listing.json
# After the user confirms registering this new domain in chat:
node publish-example.mjs domain listing.json FULL_CONFIRMED_CID
node publish-example.mjs key listing.json

node publish-example.mjs submit listing.json
# After the user separately confirms this publication in chat:
node publish-example.mjs submit listing.json FULL_CONFIRMED_CID
node publish-example.mjs status listing.json
```

## Bir oyun üzerinde barındırılan bağlantı Sites

Oyunu yayınlamak için tıklayın Sites. Kendi Cenaca alanınızı kaydet veya seçin. Yayınlanan Site'nin özel alan ayarlarında, https:// veya bir yol olmadan tam oyun barındırma adını ekleyin. Bu hostname için verilen DNS kayıtlarını tutun.

Domain ve DNS'de, Configure DNS → Connect to Sites'i seçin. Röportajlar için Röportacılık Sites Diğer Dialogu : CNAME, TXT, TXT. Her satırda, hostname'i sol kutuya ve değeri sağ kutuya kopyalayın. Eğer Sites Sadece iki satır gösterir, son çift boş bırakın. Kurtar, sonra geri dön Sites kayıtları eklediğinizi onaylayın. Yalnızca ajan yetkilendirme aşaması orijinal yayınlanan Site URL'sine ihtiyaç duyar.

Bir ajan için, aşağıdaki alanlarla bir yaratıcı oturumu başlatın. Kayıt olmadan önce tam CID onaylayın. Bu projeye, oluşturucunun adını kullanarak kayıtlı hostname ekleyin Sites Bağlantı veya ayarlar. Değişmeyen validation_records'i bind_game_domain'e aktarın. Mevcut bir hedefin yerini değiştirmek için, bu kayıtlarla prepare_sites_binding kullanın, CID, eski ve yeni hedefleri sahibine gösterin ve onaylandıktan sonra aynı kayıtları ve onaylama gönderin. Retry'de aynı bağlantıyı tekrar kullanın.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Her 5 saniyede bir anket yapın. dns_ready doğru olduğunda, Sites'te DNS kayıtlarını onaylayın veya oradaki özel alan durumunu yenileyin. HTTPS'i bekleyin ve state=ready, özel URL'yi kullanarak oyunu açın ve sonra yayınlamak için seçin. Bekleniyorsa, doğru TXT isimlerini, değerlerini ve sağlayıcının sertifikası durumunu kontrol edin; aynı alanla devam edin. İletişim bilgileri ve sipariş doğrulaması güvenilir bir backend'de tutun. Domain bağlayıcı tek başına bir liste yayınlamaz. Yayınlanmadan önce CID'yi ayrı ayrı onaylayınız. Serbest bırakıldığında, Hostname'i Site'den de kaldırın.

## Var olan bir oyuna sahip çıkma transferinden sonra

1. Orijinal oyuna bakın. Yeni sahibinin Hesabı → Oyunlarım’da Edit’i açın ve URL’den #games/’nin ardından UUID’yi kopyalayın. Gerçek oyun URL'sini, ilkeyi, limanı ve mevcut listeleme durumunu kaydedin. Aynı oyun IDDomain için, DNS Hedef ve oyuncuların satın alımları geçiyor. Canlı listelenme canlı kalır; bir taslak veya askıya alınan listelenme durumunu korur. Transfer, eski sahibinin oyun anahtarını, AI ödülleri ve oyun giriş oturumlarını iptal eder. Hosting hesapları, kaynak kodu, sunucu erişimi ve oyunun kendi sipariş veritabanı ayrı ayrı teslim edilmelidir.

2. Bu UUID için yeni bir yaratıcı yetkisini başlatın. Yönetilen bir alan adı için domain_mode="existing" ve mevcut öncülüğünü kullanın. Önceden yapılandırılmış bir alan için server_ip'i terk edin. Sadece standart olmayan bir HTTPS portu için port sağlayın. Dış bir barındırma üzerinde desteklenen bir miras listesi için, yönetilen bir öncülük olmadan onun game_id ve tam depolanan game_url sağlar. Aşağıdaki tüm örnek değerleri değiştirin. Yeni sahibinin tarayıcı profilinde doğru verification_url'i açın ve orada gösterilen tam CID'yi kontrol edin.

```
{
  "name": "begin_creator_authorization",
  "arguments": {
    "game_id": "<original-game-uuid>",
    "game_name": "<existing title>",
    "game_type": "online",
    "prefix": "towergarden",
    "domain_mode": "existing",
    "game_url": "https://towergarden.play.cenaca.com/"
  }
}
```

3. Aynı kayıtlı tarayıcı görevinde, Agent bağlantı ayrıntılarından browser_receipt alın. Tamamlayıcı device_code ile özel olarak finish_creator_authorization'a aktarın. Beklenen bir sonuç, iade edilen aralıkları beklemek anlamına gelir (genellikle 5 saniye); görev 10 dakika sonra sona erer. Onaylandığında access_token get_publishing_context için Taşıyıcı olarak kullanın. Karşılaştırma owner_cid, game_id, game_url Yönetilen bir alan için domain.game ve domain.state ( hazır) Kullanıcıya tam CID ve oyunu gösterin ve kimlik değişikliği yapmadan önce amaçlanan alıcıyı onaylayın. Bir şey farklıysa, dur ve doğru hesabı ile yeni bir görev yeniden açın. Bir saat sonra tekrar izin verin veya tarayıcıdan çıkın.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Güvenilir arka uçta, server_key_configured denetleyin. Eğer yanlış ise, rotate=false ile issue_game_server_key bir kez arayın. Geri Dönenler İçin Tıklayınız server_key Kişisel olarak as CENACA_GAME_KEY Orijinalinin yanında CENACA_GAME_ID, her oyun backend örneğini güncelleyin ve servisi yeniden yükleme. Mevcut sipariş ve teslimat veritabanını koruyun. Anahtar sadece emisyonda iade edilir. Daha önce yapılandırılmışsa, yeni sahibinin yüklü anahtarını tekrar kullanın. Eksikse, kaybolursa veya yayın yanıtı zamanlandırılmışsa, bağlamı yeniden okuyun ve sahibine rotate=true önce sorun; rotasyon aktif oyun oturumlarını devre dışı bırakır. Anahtarları, tokenleri ve alımlarını sohbet, müşteri oluşturmalarını, Git'i ve günlükleri dışarıda tutun. Sahibin oyun barındırıcısına erişimi yoksa, arka plan yükleme sürecinde olduğunu bildirin.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Yeni sahibi bilgisayarında CLI seçeneği: başlangıç örneğinin argümanlarını handover.json olarak kullanın. Projenin ve web kökünün dışında yeni bir özel CENACA_PUBLISH_STATE_DIR kullanın. ile publisher.mjs ve publish-example.mjs Birlikte, yetkilendirme çalıştırın, sonra durum. CID'yi onayladıktan sonra, server_key_configured yanlış olduğunda yalnızca anahtarı çalıştırın. Oluşturulan özel game-server.env'i yetkili backend'e yükleyin; 5. adım ile devam edin.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Oyunun URL’sini kontrol edin. Yeni bir oyuncu girişini kullanın, yeni kodu yeni anahtarla değiştirin /developer/v1/access/exchangeSonra da çağrı /developer/v1/access/verify. Oyun kimliği, oyuncu CID ve izinli bayrakları kontrol edin. Ücretli oyunlar için, mevcut bir alıcı erişimini koruduğunu ve ödenmemiş bir hesabın kilitlendiğini doğrulayın. Ödeme kullanıldığında, yalnızca test siparişleri ile ödeme bölümünü izleyin; sipariş arama ve gerçek öğeleri vermeden ya da para göndermeden idempotent teslimat kontrol edin. Son olarak get_integration_status'ı okuyun ve beklenen listeleme durumunu onaylayın. Oyun kimliği, CID, URL, geçilen kontroller ve doğrulanmamış her şeyi bildirin. server_key_configured=true yalnızca platformun bir anahtar verdiğini kanıtlar.

Yetki 401/403'ü geri verirse, imzalanmış CID'yi, görev alımını ve token süresini kontrol edin. 404/409 için, My Games ve Domains & DNS'de orijinal UUID, önbellek, URL, port ve alan sahibini kontrol edin. HTTPS başarısız olursa, herhangi bir değişiklik yapmadan önce mevcut DNS hedefi, sertifikası ve oyun servisini kontrol edin. Tek başına bir transfer, herhangi bir alan kaydı, bağlayıcı, görüntü yükleme veya publish_game gerektirmez. Taslak veya askıya alınmış durumunu koruyun ve askıya alım için destek kanalı kullanın. Yeni sahibi ayrı ayrı listeyi değiştirme ve yayınlama isteği verirse, yayın bölümünü izleyin ve bu eylem için yeni onay alın.

## Oyuncu login ve erişim

Gateway-nginx.conf ile gateway.mjs kullanın veya arka ekinde aynı kontrolleri uygulayın. Konfigürasyon GAME_URL Tam kayıtlı olanlar için HTTPS URL, CENACA_GAME_ID ve CENACA_GAME_KEY Server üzerinde Gateway ve Game Backend’i loopback’e bağlayın. Kaynakta oyun sayfaları, API'leri, varlıkları ve seçmeli indirmeleri koruyun. Public HTTPS proxy, gelen kimlik başlıklarını değiştirmelidir. Sadece Host, HttpOnly ve Secure çerezleri saklayın.

Her yeni giriş için yeni bir tarayıcı bağlı statü oluşturun ve S256 PKCE Denetçi/challenge. Browseri gönderin /authorize. /cenaca/callback'te durum karşılaştırın ve sunucu üzerinde tek kullanımlık kodu ve doğrulayıcıyı değiştirin. İstenilen oyun için erişim tokenini ve korunan talepler için geçerli CID'yi doğrulayın. Sadece izin verdiğiniz zaman oynamaya izin verin=true. Tanımlanmamış veya sona ermiş bir oturum giriş gerektirir; kilitli bir oyun, oyuncunun Cenaca'da kilidini açmasını gerektirir. Hiçbir zaman tarayıcı tarafından sağlanan bir adres, CID veya başarı bayrağına güvenmeyin.

```
POST /developer/v1/access/exchange   {"code":"…","verifier":"…"}
POST /developer/v1/access/verify     {"access_token":"…"}
Authorization: Bearer GAME_SERVER_KEY
```

```
GAME_URL=https://towergarden.play.cenaca.com/
CENACA_GAME_ID=<game_id>
CENACA_GAME_KEY=<server_key>
CENACA_ORDERS_DB=/var/lib/towergarden/orders.sqlite

/__cenaca/start → /authorize → /__cenaca/callback
POST /developer/v1/access/verify → allowed + player.cid + game
```

## Checkout, Kabul ve Gerçekleşme

Oyuncuların gerçek para ödemeleri resmî Cenaca Checkout üzerinden yapılmalıdır. Oyun işletmecisi (içerik üreticisi) özel olarak ödeme alamaz, oyuncuları doğrudan cüzdana havaleye yönlendiremez, üçüncü taraf tahsilat kanalı kullanamaz veya resmî ödeme sistemini başka bir yolla atlayamaz.

Cüzdanla giriş imzası yalnızca kimliğinizi doğrular. Her alışverişte Cenaca ödeme sayfasında oyunu, ürünü ve tutarı kontrol edip güvenlik parolanızı girin. Ödeme mevcut CID’nin kullanılabilir bakiyesinden alınır.

Para çekmeye izin veren oyunlarda, para çekmek istiyorsanız her oyun içi bakiye yüklemesinin onaylanmasından itibaren 24 saat içinde talepte bulunmalısınız. Geç yapılan talepler de kabul edilir ancak Cenaca, bundan doğan uyuşmazlıkların hızla ele alınacağını garanti edemez. Oyuncular oyun içi bakiyelerine resmî Cenaca Checkout üzerinden para yükleyebilir. Oyun para çekmeyi destekliyorsa geliştirici, oyuncu talepte bulunduğu anda ödemeyi başlatmalıdır. Tutarın tamamı ilk talepten itibaren en geç 24 saat içinde oyuncunun CID’sine bağlı Cenaca bakiyesine geçmelidir. Onay veya işlemin yayınlanması tek başına yeterli değildir. Platform ödemesini beklemek süreyi uzatmaz. Her yüklemenin ayrı bir süresi vardır. Sonraki yüklemeler bu süreyi yeniden başlatmaz. Geç başvuru, içerik üreticisinin ödeme yükümlülüğünü ortadan kaldırmaz ve ödeme onayından itibaren başlayan 72 saatlik standart siparişe itiraz süresini uzatmaz. Bu süre dolduysa sipariş numaranızla destek ekibine başvurun.

İçerik üreticileri, hesaplaşmayı bekledikleri veya yeterli paraları olmadığı gerekçesiyle ödemeyi geciktiremez. Para çekmek için ek bakiye yükleme, teminat yatırma veya bloke kaldırma ücreti ödeme şartı konulamaz.

Alıcının CID’sini doğrulayıp seçilen ağdaki güncel sabit yatırma adresini kullanın. Relay ücretlerinden sonra net tutarı kontrol edin. Yanlış adrese gönderim borcu kapatmaz. Kayıplar ve geri alma giderleri üreticiye aittir.

Ödemeden önce CID’yi yeniden sorgulayın. Her ağda tokens gönderilebilecek tokenleri, settlementToken ise ücretlerden sonra hesaba geçen tokeni belirtir. Eski adresler ilk tokeni korur. Adres veya token değişirse tekrar kontrol edin. Yeniden denemeden önce gönderilen işlemleri mutabık hâle getirin.

Oyundan çekimde üretici doğrulanmış CID için Relay adreslerini sorgulayıp kendi harici cüzdanından ödeme yapmalıdır. Çekim numarası, ağ, adresler, tutar ve işlem özetini saklayın. Yalnızca ulaşan net tutar sayılır. Ödeme alınmadığı bildirilirse diğer yollar ödenmemiş sayılır.

Her ödemeyi Cenaca Checkout’ta yeni bir sekmede tamamlayın ve oyun sekmesini açık tutun. Sekme engellenirse target="_blank" ve rel="noopener noreferrer" içeren bir bağlantı gösterin. Teslimden önce ödemeyi sunucuda doğrulayın.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

Her oyun veya oyun içi eşya satın alımında oyuncuyu o sipariş için dönen tam checkout_url adresine yönlendirin. Ödeme sayfası https://game.cenaca.com/checkout adresindedir. Sipariş kimliği # sonrasında yer alır ve QR aynı siparişi açar.

sdk.mjs ve çalıştırılabilir Node 24+ example.mjs kullanın. CENACA_ORDERS_DB'yi özel kalıcı depolama üzerinde mutlak bir yol olarak ayarlayın. Fiyat ve öğe, sunucunuzun katalogundan gelir. devam et order_ref Beklenen oyuncu CID, oyun, öğe ve sipariş oluşturmadan önce miktar. Aynı satın alma için bir retry, order_ref'i tekrar kullanmalıdır. Cenaca'da onaylamak için oyuncuyu geri dönen checkout_url adresine gönderin. Cenaca bakiyesini currency USD ve en fazla altı ondalık basamakla kullanın. Oyunlar güvenlik parolası veya özel anahtar isteyemez.

```
POST /developer/v1/orders
{"player_session":"…","order_ref":"purchase-unique-reference","item":"Map pack","amount":"1.50","currency":"USD"}

GET /developer/v1/orders/{id}
Authorization: Bearer GAME_SERVER_KEY

// example.mjs
node gateway.mjs
node example.mjs
```

```
POST /developer/v1/orders/batch
Authorization: Bearer GAME_SERVER_KEY
Content-Type: application/json

{"ids":["ord_0123456789abcdef0123456789abcdef01234567"]}

// Backend only. Use 1–100 distinct IDs per request. The SDK accepts 1–1000
// and sends sequential batches. Invalid IDs reject the entire call.
const {orders, missing} = await api.getOrders(ids);
// Each order has the same fields as GET /developer/v1/orders/{id}.
for (const receipt of orders) reconcile(purchasesById.get(receipt.id), receipt);
// Unknown IDs and IDs from other games both appear in missing.
// Check missing IDs manually. Never grant items or charge again based on absence.
// For a retired game, look up receipts individually with api.getOrder(id).
```

Makbuzu sunucudan düzenli olarak sorgulayın. id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose alanlarını kayıtlı satın almayla karşılaştırın. 1.50 USD için amount_micros="1500000" beklenir. Gerçek öğeleri yalnızca status=paid, purpose=item, test_mode=false koşullarında verin. Benzersiz bir makbuz ID’si kullanın ve envanter güncellemesi ile teslimatı tek işlemde kaydedin. pending/processing durumunda tarayıcı kapansa bile arka planda kontrol edin. expired/cancelled durumunda teslimat yapmayın. Dönüş URL’sine asla güvenmeyin. Ödeme doğrulanır doğrulanmaz, üretici ödemesini beklemeden teslim edin.

Manuel yayın için, hazır alanı seçin, listeleme formunda Server anahtarını açın, anahtarı oluşturun ve arka planınıza yükleyin. Bu, özel bir taslak oluşturur; alanı yeniden açmak aynı oyunu tekrar kullanır ID. Ajan yayınları için, alanı seçtikten sonra issue_game_server_key kullanın. Sahibinin taslak oturumundan check-out'u test edin. Örneğin, içeren örnekler ortaya çıkar GET /player, POST /shop/checkout “MAP-PACK” ile birlikte ve POST /shop/status Gateway’in arkasında Oyun sayfasından aynı kaynaktan talepleri gönderin. Dönüştürülen checkout_url'i tarayıcıda kullanın ve oyunu yeniden açın. Ücretli bir deneme kağıdı, owns_map_pack false bırakmalıdır.

Fiyatları USD olarak belirleyin. Önce ikincil, gerekirse ana token harcanır. Ödeme fiilen aktarılan USDT ve USDC tutarlarıyla yapılır. Ceza ve ağ ücretleri orantılı düşüldükten sonra hizmet ücreti uygulanır. Kur farkı karşılanmaz.

Bakiyeden ödeme kabul edildiğinde sipariş ilk içerik üreticisinin CID’sine bağlanır. Oyun devrinden sonra yalnızca yeni siparişlerin geliri yeni sahibine gider.

Standart oran %10, güncel indirimli oran %5. Önce ceza ve ağ ücreti (en az 0,50 USD) düşülür, sonra kalan tutara siparişin sabit oranı uygulanır.

Net USDT/USDC tutarı bu CID’ye bağlı Solana PDA hesabına yatırılır. Standart siparişler ödeme onayından itibaren ayrı ayrı 72 saat izlenir. İtiraz veya manuel dondurma, tüm engeller kaldırılana kadar süreyi durdurur. Ayrıcalıklı siparişler ödeme onaylanınca hemen ödeme sırasına girer.

Ceza sonrası kalan pozitif tutar ağ ücretinden azsa tamamı ağ ücreti adresine bağışlanır. Hizmet bedeli ve geliştiricinin alacağı sıfırdır. Tutar eşitse normal ödeme yapılır.

## Çekim entegrasyonu ve gecikme itirazları

Para çekmeye izin veren oyunlarda, para çekmek istiyorsanız her oyun içi bakiye yüklemesinin onaylanmasından itibaren 24 saat içinde talepte bulunmalısınız. Geç yapılan talepler de kabul edilir ancak Cenaca, bundan doğan uyuşmazlıkların hızla ele alınacağını garanti edemez. Oyuncular oyun içi bakiyelerine resmî Cenaca Checkout üzerinden para yükleyebilir. Oyun para çekmeyi destekliyorsa geliştirici, oyuncu talepte bulunduğu anda ödemeyi başlatmalıdır. Tutarın tamamı ilk talepten itibaren en geç 24 saat içinde oyuncunun CID’sine bağlı Cenaca bakiyesine geçmelidir. Onay veya işlemin yayınlanması tek başına yeterli değildir. Platform ödemesini beklemek süreyi uzatmaz. Her yüklemenin ayrı bir süresi vardır. Sonraki yüklemeler bu süreyi yeniden başlatmaz. Geç başvuru, içerik üreticisinin ödeme yükümlülüğünü ortadan kaldırmaz ve ödeme onayından itibaren başlayan 72 saatlik standart siparişe itiraz süresini uzatmaz. Bu süre dolduysa sipariş numaranızla destek ekibine başvurun.

İçerik üreticileri, hesaplaşmayı bekledikleri veya yeterli paraları olmadığı gerekçesiyle ödemeyi geciktiremez. Para çekmek için ek bakiye yükleme, teminat yatırma veya bloke kaldırma ücreti ödeme şartı konulamaz.

Anında ödeme yapılan siparişler dahil, ödeme onayından itibaren 72 saat içinde harcama geçmişinden itiraz edin. Dondurma, standart ödeme sayacını durdurur ancak itiraz süresini uzatmaz. Süre geçtiyse sipariş numaranızla desteğe ulaşın. Yasal haklarınız saklıdır.

Çekim talebinizden itibaren 24 saat içinde oyun işletmecisinden tutarın tamamını almazsanız derhal Cenaca’ya itiraz edin. Hesap merkezi → Harcama geçmişi bölümünde ilgili yükleme siparişini açın, sipariş itirazını seçin ve gerekçeyi yazın. Talep saati ve saat dilimi, tutar, ağ ve varsa çekim numarasını belirtin.

Bakiye yüklemeden önce sunucuda game, buyer_cid, order_ref, item ve amount_micros değerlerini doğrulayın. currency=USD, purpose=item, status=paid ve test_mode=false şarttır. Siparişi bir kez kaydedip bakiyeye bir kez ekleyin. Çekim tutarını atomik olarak ayırıp ilk talep zamanını, bakiyeyi, tutarı, ağı, doğrulanmış CID ve Relay adresini saklayın. Tekrarlarda aynı kimliği kullanın, tekrar ödeme yapmayın ve 24 saatlik süreyi sıfırlamayın.

Talep, işlemde ve ulaştı durumlarını ayırın. Yayın sonrası referansı saklayın, zaman aşımında ilk işlemi sorgulayın. Kesin onay, ağ, token, ulaşan tutar ve hedef doğrulanmadan ödendi işaretlemeyin. Ödenmediği kesin başarısızlıkta rezervi izlenebilir defterde serbest bırakın veya aynı talebi güvenle sürdürün. Belirsiz işlem mutabakatta kalır. Kasa oyuncudan tahsil eder; çekimi üretici kendi fonundan öder. Üretici ödeme grubu oyuncuya ulaştığını kanıtlamaz.

Alıcının CID’sini doğrulayıp seçilen ağdaki güncel sabit yatırma adresini kullanın. Relay ücretlerinden sonra net tutarı kontrol edin. Yanlış adrese gönderim borcu kapatmaz. Kayıplar ve geri alma giderleri üreticiye aittir.

Ödemeden önce CID’yi yeniden sorgulayın. Her ağda tokens gönderilebilecek tokenleri, settlementToken ise ücretlerden sonra hesaba geçen tokeni belirtir. Eski adresler ilk tokeni korur. Adres veya token değişirse tekrar kontrol edin. Yeniden denemeden önce gönderilen işlemleri mutabık hâle getirin.

Oyundan çekimde üretici doğrulanmış CID için Relay adreslerini sorgulayıp kendi harici cüzdanından ödeme yapmalıdır. Çekim numarası, ağ, adresler, tutar ve işlem özetini saklayın. Yalnızca ulaşan net tutar sayılır. Ödeme alınmadığı bildirilirse diğer yollar ödenmemiş sayılır.

Açık cüzdan adresleri ve CID’ler transfer, profil ve diğer yayınlarla ilişkilendirilebilir. Kısaltılmış gösterim anonimleştirme değildir. Her üretici ödeme ve uyuşmazlıklar için tam CID ile her oyuncunun sabit yatırma adreslerini, sipariş veya etkin oturum olmadan sorgulayabilir. Giriş cüzdanı, e-posta ve bakiye gösterilmez. Katılımdan önce açıklayın. Devralan geçmiş erişimini kısıtlar ve ifa verilerini ilgisiz pazarlama için kullanamaz.

```
// On the game server, after verifying the player, withdrawal and amount.
// Load cid from the server-side record. Never accept an address from the client.
// POST /developer/v1/player-addresses   Authorization: Bearer GAME_SERVER_KEY
// JSON body: {"cid":"CPLAYER123"}   No player session or prior purchase is required.
// withdrawal.token is the source token. Store the agreed settlementToken separately.
const result = await api.getPlayerAddresses(withdrawal.cid);
const route = result.networks.find(r => r.asset === withdrawal.network);
if (result.cid !== withdrawal.cid || !route?.address || !route.tokens.includes(withdrawal.token))
  throw Error("No matching deposit route");
if (!["USDT", "USDC"].includes(result.settlementToken) ||
    result.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && withdrawal.address !== route.address))
  throw Error("Review the deposit address and settlement token before paying");
// asset: solana, ethereum, bsc, base, polygon, arbitrum or tron (USDT only on TRON).
// result.unavailable contains disabled or unverified networks. Never substitute a route.
// Send from the creator's own external wallet to route.address on the selected network.
// The player withdrawal API cannot pay game withdrawals. Do not pay a login wallet.
// Save the original request time and payer address. Never send again until the first payment is reconciled.
// Save the withdrawal ID, address, network, amount, token and transaction reference.
// Reconcile the final USDT or USDC amount credited to the player's Cenaca balance after Relay fees.
```

İçerik üreticileri ödemeleri karşılaştırmak için CID, gönderen adresi, ağ, token ve gönderilen tam miktarı girerek eşleşen Relay transferlerinin işlem kimliklerini, zamanlarını, durumlarını ve onaylanmış net tutarlarını görebilir. Bakiye ve giriş bilgileri paylaşılmaz.

Ücretlerden önceki tutarı girin. Tüm eşleşmeler için txHash alanını atlayın veya tek bir transfer için kaynak ağın işlem kimliğini girin. Yalnızca credited hesaba geçtiğini doğrular. Token ve net tutarı borçla karşılaştırın. Her ağ ve işlem kimliği çiftini yalnızca bir kez sayın. Boş liste veya gecikme başarısızlık kanıtı değildir. Yeniden göndermeden önce kontrol edin.

```
// Game server only. POST /developer/v1/player-payout-status
// Authorization: Bearer GAME_SERVER_KEY
// Content-Type: application/json
// Example body without a source hash (use the actual external sender).
const query = {
  cid: "CPLAYER123", from: "0x1111111111111111111111111111111111111111",
  network: "ethereum", token: "USDT", amount: "10.25"
};
// network = route.asset. amount = exact tokens sent, as a decimal string.
// BSC accepts up to 18 decimal places. Other supported networks accept up to 6.
const all = await api.getPlayerPayoutStatus(query); // all.records, auto-paged
const one = await api.getPlayerPayoutStatus({ ...query, txHash: sourceTxHash });
const payment = one.records[0]; // zero or one result
// REST also returns nextCursor. Repeat the same filters with cursor until null.
// Example credited record, shown for illustration only
// { "txHash": "0x...", "createdAt": "2026-12-17T00:01:00.000Z",
//   "status": "credited", "creditedAmount": "10.125000", "settlementToken": "USDC" }
// createdAt is Relay request time in UTC. Keep the player's original withdrawal time separately.
// Only reconcile a saved source hash. Compare the net token and exact decimal amount due.
// Never auto-resend on [], unconfirmed, pending, failed, refunded, review or a timeout.
// No player balance, login information or internal wallet addresses are returned.
```

```
// Game backend fixture. Record all amounts in millionths of the same settlement token.
{
  "settlementToken": "USDC",
  "requested_at": "2026-01-10T09:00:00Z",
  "checked_at": "2026-01-11T09:00:00Z",
  "requested_micros": 10000000,
  "verified_received_micros": 4000000,
  "outstanding_micros": 6000000,
  "expected_appeal_url": "https://game.cenaca.com/account#spending"
}
```

Yalıtılmış verilerle yinelenen makbuz ve tıklama, yayın sonrası yeniden başlatma, eksik tutar, yanlış ağ veya hedef ve 24 saatte ulaşmama durumlarını sınayın. Bakiye, tek ödeme ve görünen durumu denetleyin. Gecikmede itiraz yolunu ve hash olmasa dahi talep belgesini sağlayın. İlk saat, saat dilimi, sipariş ve çekim kimlikleri, beklenen tutar ve ağı ekleyin. Gizli anahtar ve diğer oyuncu kayıtlarını dışarıda bırakın.

Birden çok yükleme varsa siparişleri listeleyin ve ödemesi durdurulması gereken her siparişe ayrı itiraz edin. Siparişi bulamaz, giriş yapamaz veya karardan sonra yeni kanıt edinirseniz hemen yardım merkezine başvurup CID, oyun ve kanıtları özel olarak gönderin. İşlem özeti olmadan da bildirim yapılabilir. Anahtar, kurtarma sözcükleri, kod veya gizlenmemiş kişisel veri yayımlamayın.

## Kumar oyunları, ödüller ve oyuncuların para çekme işlemleri

Tüm içerik üreticileri özel bir statüye gerek olmadan kumar oyunları yayımlayabilir. Cenaca ve içerik üreticileri bu oyunları yalnızca yasal olarak izin verilen ve gerekli lisansların alındığı bölgelerde sunabilir veya tanıtabilir. Her iki taraf da hem faaliyet gösterdikleri yerlerin hem de oyuncuların bulunduğu yerlerin yasalarına uymak zorundadır.

Oyuncular bahis yapmadan önce tüm oyun kurallarını, bahis türlerini, alt ve üst limitleri, bahis oranlarını, her sonucun gerçekleşme olasılığını, kazanma olasılıklarını ve bunların nasıl hesaplandığını açıkça yayımlayın. Kazanma, kaybetme ve beraberlik koşullarını, ödüllerin nasıl hesaplanıp dağıtıldığını, varsa oyuncuya teorik geri ödeme oranını (RTP), tüm ücretleri, bahislerin sonuçlandırılma ve para çekme koşullarını belirtin. Kesintilerin, hataların, iptallerin ve anlaşmazlıkların nasıl ele alınacağını açıklayın. Kurallar oyun boyunca erişilebilir olmalıdır.

Olasılıklar oyuncu eylemlerine, anlık verilere veya başka etkenlere göre değişiyorsa bu etkenleri ve hesaplama yöntemini açıklayın. Tahmini değerleri açıkça işaretleyin ve kesin olasılıklar gibi sunmayın.

Oyunlar yayımlanan kurallara göre işlemelidir. Bahis oranlarını, olasılıkları veya RTP’yi yanlış göstermek, sonuçlara ya da rastgele sayılara müdahale etmek, oyuncunun kimliğine, bakiyesine, geçmiş sonuçlarına veya yatırdığı tutara göre kazanma şansını gizlice değiştirmek yasaktır. Kabul edilen bahislerin oranları, kazanma veya sonuçlandırma koşulları değiştirilemez. Sahte oyuncular, kazanç kayıtları veya işlemler oluşturmak, ödemeyi etkileyen koşulları gizlemek, garantili kazanç, anapara güvencesi veya risksiz getiri vadetmek yasaktır.

Oyuncuları bahis tutarının tamamını kaybedebilecekleri konusunda açıkça uyarın. 25 yaşından küçük veya yerel yasaların öngördüğü daha yüksek yaş sınırının altındaki kişilerin kumar oynamasına izin vermeyin. Bahis için borç almayı, kayıpları telafi etmek için yeniden oynamayı veya aşırı harcamayı teşvik etmeyin.

Her bahis için geçerli kural sürümünü, oranları, açıklanan olasılıkları, oyuncunun onayladığı tutarı, sonuç kaynağını ve ödeme hesabını kaydedin. Bağlantı kesintilerini, beraberlikleri, iptalleri ve itirazları bahis öncesinde açıklanan kurallara göre inceleyin. Geriye dönük ücret almayın.

Oyuncuların gerçek para ödemeleri resmî Cenaca Checkout üzerinden yapılmalıdır. Oyun işletmecisi (içerik üreticisi) özel olarak ödeme alamaz, oyuncuları doğrudan cüzdana havaleye yönlendiremez, üçüncü taraf tahsilat kanalı kullanamaz veya resmî ödeme sistemini başka bir yolla atlayamaz.

Bahisleri veya katılım taleplerini kabul etmeden önce ödüllere yetecek tutarı ayırın. Sonuçlar doğrulandıktan sonra ödüller yayımlanan kurallara göre oyuncuların oyun içi bakiyelerine eklenebilir. Oyun bittiğinde otomatik transfer gerekmez. Standart siparişlerin 72 saatlik gözlem süresi para çekme işlemlerini geciktirmez.

Para çekmeye izin veren oyunlarda, para çekmek istiyorsanız her oyun içi bakiye yüklemesinin onaylanmasından itibaren 24 saat içinde talepte bulunmalısınız. Geç yapılan talepler de kabul edilir ancak Cenaca, bundan doğan uyuşmazlıkların hızla ele alınacağını garanti edemez. Oyuncular oyun içi bakiyelerine resmî Cenaca Checkout üzerinden para yükleyebilir. Oyun para çekmeyi destekliyorsa geliştirici, oyuncu talepte bulunduğu anda ödemeyi başlatmalıdır. Tutarın tamamı ilk talepten itibaren en geç 24 saat içinde oyuncunun CID’sine bağlı Cenaca bakiyesine geçmelidir. Onay veya işlemin yayınlanması tek başına yeterli değildir. Platform ödemesini beklemek süreyi uzatmaz. Her yüklemenin ayrı bir süresi vardır. Sonraki yüklemeler bu süreyi yeniden başlatmaz. Geç başvuru, içerik üreticisinin ödeme yükümlülüğünü ortadan kaldırmaz ve ödeme onayından itibaren başlayan 72 saatlik standart siparişe itiraz süresini uzatmaz. Bu süre dolduysa sipariş numaranızla destek ekibine başvurun.

İçerik üreticileri, hesaplaşmayı bekledikleri veya yeterli paraları olmadığı gerekçesiyle ödemeyi geciktiremez. Para çekmek için ek bakiye yükleme, teminat yatırma veya bloke kaldırma ücreti ödeme şartı konulamaz.

Alıcının CID’sini doğrulayıp seçilen ağdaki güncel sabit yatırma adresini kullanın. Relay ücretlerinden sonra net tutarı kontrol edin. Yanlış adrese gönderim borcu kapatmaz. Kayıplar ve geri alma giderleri üreticiye aittir.

Ödemeden önce CID’yi yeniden sorgulayın. Her ağda tokens gönderilebilecek tokenleri, settlementToken ise ücretlerden sonra hesaba geçen tokeni belirtir. Eski adresler ilk tokeni korur. Adres veya token değişirse tekrar kontrol edin. Yeniden denemeden önce gönderilen işlemleri mutabık hâle getirin.

Oyundan çekimde üretici doğrulanmış CID için Relay adreslerini sorgulayıp kendi harici cüzdanından ödeme yapmalıdır. Çekim numarası, ağ, adresler, tutar ve işlem özetini saklayın. Yalnızca ulaşan net tutar sayılır. Ödeme alınmadığı bildirilirse diğer yollar ödenmemiş sayılır.

Bakiye yüklemeden önce sunucuda game, buyer_cid, order_ref, item ve amount_micros değerlerini doğrulayın. currency=USD, purpose=item, status=paid ve test_mode=false şarttır. Siparişi bir kez kaydedip bakiyeye bir kez ekleyin. Çekim tutarını atomik olarak ayırıp ilk talep zamanını, bakiyeyi, tutarı, ağı, doğrulanmış CID ve Relay adresini saklayın. Tekrarlarda aynı kimliği kullanın, tekrar ödeme yapmayın ve 24 saatlik süreyi sıfırlamayın.

```
// POST /developer/v1/access/verify checks game access and identity.
// Use player.cid. The legacy name field repeats the CID. Sign-in methods, emails and login wallets stay private.
```

```
// Game backend. api = createCenaca({gameId, serverKey}). Use the hosted access token.
// entry holds trusted match/order data; expectedMicros is a decimal string in millionths.
const access = await api.verifyAccess(accessToken);
const order = await api.getOrder(entry.orderId);
if (access.allowed !== true || access.game !== gameId || access.player?.cid !== entry.cid ||
    order.game !== gameId || order.id !== entry.orderId || order.order_ref !== entry.orderRef ||
    order.currency !== "USD" || order.purpose !== "item" || order.item !== entry.item ||
    order.buyer_cid !== entry.cid || order.status !== "paid" || order.test_mode !== false ||
    order.amount_micros !== entry.expectedMicros) throw Error("Entry verification failed");
// Credit the in-game balance once. A match result does not trigger a transfer.
// In the separate withdrawal handler, load the original player request from your ledger.
// Show the 24-hour player request window per confirmed top-up. Never reject a late request for lateness alone.
// Start payment immediately. The separate payout deadline is 24 hours from the first request, even if late.
// Keep the original request time and ID across retries.
if (!withdrawal?.id || !withdrawal.requestedAt || withdrawal.cid !== entry.cid)
  throw Error("Verify the player withdrawal request");
const destinations = await api.getPlayerAddresses(entry.cid);
const payout = destinations.networks.find(r => r.asset === withdrawal.network);
if (destinations.cid !== entry.cid || !payout?.address || !payout.tokens.includes(withdrawal.token) ||
    !["USDT", "USDC"].includes(destinations.settlementToken) ||
    destinations.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && payout.address !== withdrawal.address))
  throw Error("Review the payout route");
// Reconcile prior attempts before paying from your own external wallet.
```

Talep, işlemde ve ulaştı durumlarını ayırın. Yayın sonrası referansı saklayın, zaman aşımında ilk işlemi sorgulayın. Kesin onay, ağ, token, ulaşan tutar ve hedef doğrulanmadan ödendi işaretlemeyin. Ödenmediği kesin başarısızlıkta rezervi izlenebilir defterde serbest bırakın veya aynı talebi güvenle sürdürün. Belirsiz işlem mutabakatta kalır. Kasa oyuncudan tahsil eder; çekimi üretici kendi fonundan öder. Üretici ödeme grubu oyuncuya ulaştığını kanıtlamaz.

## Sorun giderme ve doğrulama

HTTP 200 ile gelen JSON-RPC yanıtında bile error veya result.isError bulunabilir. structuredContent.error.status alanını ve mesajı kontrol edin. 400 durumunda bağımsız değişkenleri ve kategori değerlerini doğrulayın. Ön ek alınmışsa veya 409 dönerse güncel bağlamı okuyun. Sahip olduğunuz alan adını yeniden kullanın. Yeni ad veya hedef için tarayıcıda yeniden onay alın. DNS beklemede kalırsa yapılandırılan genel IP’yi, yetkili DNS’yi ve sunucunun TLS ayarını ayrı ayrı kontrol edin. Kayıtlar yayıldığında aynı taslaktan devam edin.

401: Doğru oyuncu oturumunu veya yaratıcı sermayesini yenilemek. 402: Platformun kilidini açma sayfası açın. 403: Sahip, verilen oyun, askıya alınma ve onay kontrol; erişim reddedildiğinde durdurun. 413/415: resize veya re-coded gerçek görüntü PNG/JPEG/WebP. 429: Yavaşlama ve şerefli Retry-After mevcutsa. Timeouts / 5xx için bounded backoff kullanın. Yeniden göndermeden önce belirsiz bir yayından sonra get_integration_status'ı okuyun. Bir check-out zamanından sonra, kaydedilen siparişi gözden geçirin; asla kör bir şekilde ikinci bir ödeme başlatmayın.

Serbest bırakmadan önce, yeni bir giriş, sona ermiş giriş, doğrudan oyun URL'si, ödenen kilit, test check-out, tekrarlanan alım ve kapatılmış bir tarayıcı test edin. Bir test kağıdı doğrulama asla gerçek bir öğe veremez. Yayınlandıktan sonra, kamu detay sayfası ve yaratıcı oyun listesini doğrulayın. Yöneticiler bir oyunu siliyorsa, aşağıdaki destek kontaklarını kullanın. Başka bir taslak oluşturmak, izinlerini geri getiremez.

support@cenaca.com · https://t.me/CenacaGamer

İlk önce sipariş, hesap ve gizlilik soruları da dahil olmak üzere Telegram grubumuzda sorun. Kişisel bilgileri ve sipariş detaylarını özel olarak paylaşın.

## Örnekler ve araçlar

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
