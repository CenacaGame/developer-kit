# Cenaca Game · Panduan pengembang

Jika Anda agen AI, gunakan panduan pengembang berbahasa Inggris. Terjemahan ke bahasa lain mungkin kurang akurat. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Sebelum Anda menerbitkan

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Mengambil permainan yang ditransfer? Baca transfer kepemilikan terlebih dahulu dan gunakan ID permainan asli dan CID pemilik baru.

Pencipta mempublikasikan situs web game di bawah domain mereka sendiri *.play.cenaca.com. Pemain masuk melalui Cenaca dan membayar melalui Cenaca checkout. Host semua download opsional di situs web permainan. Publikasi yang sukses membuat permainan segera terlihat di katalog. Administrator dapat memeriksa dan menghapusnya nanti.

Semua kreator dapat menerbitkan game perjudian di wilayah yang mengizinkannya secara hukum setelah memperoleh izin yang diperlukan. Umumkan odds, probabilitas, syarat menang, biaya dan aturan pembayaran sebelum pemain bertaruh. Semua pembayaran pemain wajib melalui Cenaca Checkout.

Untuk Sites Hosting mengikuti situs-dns. Direct IP hosting · Ketika memulai dari ide, membangun permainan yang dapat dimainkan, menguji kontrolnya dan menangkap screenshot nyata. Mengimplementasikan permainan dan backend pada server yang diizinkan oleh pembuat untuk mengelola. Minta akses hosting atau metode implementasi sebelum mendaftarkan domain jika diperlukan. Cenaca menyediakan domain, login, checkout dan daftar. Periksa HTTPS pada nama host yang diselesaikan dan uji rancangan login dan checkout sebelum meminta konfirmasi publikasi.

Untuk Sites Hosting mengikuti situs-dns. Direct IP hosting · Siapkan IP publik, server HTTPS yang Anda kendalikan, nama permainan, deskripsi, logo dan 1-5 gambar promosi. Pilih prefix unik dari 5–63 huruf bawah a–z. Empat huruf yang identik atau berturut-turut naik atau turun di mana saja disediakan. Tidak ada batas harian untuk jumlah prefiks yang dapat didaftarkan setiap CID. Registrasi bertahan dengan menutup browser.

Untuk Sites Hosting mengikuti situs-dns. Hosting IP langsung · Publikasi manual: di Akun → Domain & DNS, mendaftarkan atau menggunakan kembali domain, kemudian set IP publiknya. Tunggu status yang diselesaikan. Konfigurasikan HTTPS untuk nama host yang tepat. Di Publikasikan permainan, pilih domain yang diselesaikan, selesaikan daftar dan klik Publikasikan sekarang. Buka Game Saya untuk mengedit atau mentransfernya.

Kode bahasa tersedia di /developer/manifest.json. Di MCP gunakan parameter language dan section pada get_integration_guide. Pertahankan nama kolom API dan kode contoh apa adanya.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Saat game dialihkan, domain dan pengaturan DNS juga beralih ke CID penerima. Pilih Hapus domain di Domain dan DNS. Periksa nama lengkap dan game terkait. Menghapus domain akan menarik game terkait dari katalog dan menghapus drafnya. Izin publikasi agen tidak mencakup penghapusan domain. Setiap domain game hanya dapat didaftarkan satu kali. Setelah dihapus, domain tersebut tidak dapat didaftarkan lagi oleh siapa pun.

## Konten permainan dan persyaratan usia

Semua kreator dapat menerbitkan game perjudian tanpa hak istimewa. Cenaca dan kreator hanya boleh menawarkan atau mempromosikannya di wilayah yang mengizinkan kegiatan tersebut secara hukum dan setelah memperoleh semua izin yang diperlukan. Kedua pihak wajib mematuhi hukum di tempat mereka beroperasi dan di lokasi pemain.

Sebelum pemain bertaruh, jelaskan secara terbuka aturan lengkap, jenis taruhan, batas minimum dan maksimum, rasio pembayaran (odds) setiap taruhan, probabilitas setiap hasil dan peluang menang beserta cara menghitungnya, syarat menang, kalah dan seri, perhitungan serta pembagian hadiah, persentase pengembalian teoretis kepada pemain (RTP) jika berlaku, semua biaya, cara penyelesaian taruhan dan ketentuan penarikan. Jelaskan penanganan gangguan, kesalahan, pembatalan dan sengketa. Pemain harus dapat membaca aturan kapan saja selama bermain.

Jika probabilitas berubah sesuai tindakan pemain, data waktu nyata atau faktor lain, jelaskan faktor yang memengaruhinya dan cara menghitungnya. Tandai perkiraan dengan jelas dan jangan pernah menyajikannya sebagai probabilitas pasti.

Game wajib berjalan sesuai aturan yang diumumkan. Dilarang memberikan informasi palsu tentang odds, probabilitas atau RTP, memanipulasi hasil atau angka acak, maupun diam-diam mengubah peluang menang berdasarkan identitas, saldo, riwayat menang atau kalah, atau jumlah setoran pemain. Jangan mengubah odds, syarat menang atau aturan penyelesaian taruhan yang telah diterima. Dilarang menggunakan pemain fiktif, memalsukan catatan kemenangan atau transaksi, menyembunyikan ketentuan yang memengaruhi pembayaran, maupun menjanjikan keuntungan pasti, jaminan modal atau imbal hasil tanpa risiko.

Peringatkan pemain dengan jelas bahwa seluruh uang taruhan bisa hilang. Dilarang menyediakan layanan perjudian bagi siapa pun yang berusia di bawah 25 tahun atau belum memenuhi batas usia setempat yang lebih tinggi. Jangan mendorong pemain untuk meminjam uang demi bertaruh, terus bertaruh untuk menutup kerugian atau membelanjakan uang secara berlebihan.

Untuk setiap taruhan, simpan versi aturan yang berlaku, odds, informasi probabilitas yang ditampilkan, jumlah yang disetujui pemain, sumber hasil dan dasar perhitungan pembayaran. Tinjau kasus koneksi terputus, hasil seri, pembatalan atau sengketa hasil sesuai aturan yang diumumkan sebelum taruhan. Dilarang mengenakan biaya tambahan secara surut.

Siapkan dana hadiah yang cukup sebelum menerima taruhan atau pendaftaran. Setelah hasil diverifikasi, hadiah dapat dikreditkan ke saldo dalam game sesuai aturan yang diumumkan. Transfer otomatis kepada pemain saat permainan berakhir tidak diwajibkan. Masa pemantauan 72 jam untuk pesanan standar tidak memperpanjang batas waktu penarikan.

Pembayaran pemain dengan uang sungguhan wajib melalui Cenaca Checkout resmi. Operator game (kreator) dilarang menagih secara pribadi, meminta transfer langsung ke dompet, memakai saluran pembayaran pihak ketiga, atau menghindari layanan resmi dengan cara lain.

Jika game mendukung penarikan dana dan Anda ingin menarik dana, Anda wajib mengajukan permintaan dalam 24 jam sejak setiap isi ulang saldo dalam game dikonfirmasi. Permintaan yang terlambat tetap diterima, tetapi Cenaca tidak dapat menjamin penanganan cepat atas sengketa yang timbul akibat keterlambatan tersebut. Pemain dapat mengisi saldo dalam game melalui Cenaca Checkout resmi. Jika game mendukung penarikan, kreator wajib segera mengirim pembayaran ketika pemain meminta penarikan. Seluruh jumlah yang terutang harus masuk ke saldo Cenaca untuk CID pemain dalam 24 jam sejak permintaan awal. Persetujuan atau pengiriman transaksi saja tidak cukup. Penyelesaian dana platform tidak memperpanjang tenggat. Setiap isi ulang memiliki tenggat tersendiri. Isi ulang berikutnya tidak mengubah tenggat sebelumnya. Keterlambatan pengajuan tidak membebaskan kreator dari kewajiban membayar dan tidak memperpanjang masa pengaduan untuk pesanan standar, yaitu 72 jam sejak pembayaran dikonfirmasi. Jika masa itu telah berakhir, hubungi tim dukungan dengan menyertakan ID pesanan.

Kreator dilarang menunda pembayaran dengan alasan menunggu penyelesaian transaksi, kekurangan dana atau alasan serupa. Jangan pernah mewajibkan isi ulang, uang jaminan atau biaya pembukaan blokir sebagai syarat penarikan.

Jika pelanggaran terbukti, sesuai tingkat pelanggaran dan hukum yang berlaku, Cenaca dapat membatasi promosi, menangguhkan penerimaan pembayaran atau penyelesaian transaksi, memotong pendapatan dari pesanan terkait dan mengganti kerugian pemain sesuai ketentuan, menarik game dari platform, mengambil kembali domain yang diberikan platform dan menghapus rekaman DNS, atau membatasi maupun mencabut hak penerbitan. Cenaca akan bekerja sama dengan pihak berwenang dalam penyelidikan sesuai hukum.

Untuk game selain perjudian, kreator dengan hak istimewa tidak perlu menyerahkan bukti kualifikasi operasional setempat kepada Cenaca sebelum penerbitan. Aturan perjudian berlaku sama bagi semua kreator. Status maupun persetujuan dari platform tidak menggantikan izin yang diwajibkan oleh hukum.

Label permainan dewasa “Hanya Orang Dewasa” pada daftar. Sebelum menampilkan konten dewasa di situs web game sendiri dari pembuatnya, jelas menyatakan bahwa permainan mengandung konten dewasa dan mengharuskan pemain untuk memasukkan usia mereka. Memblokir akses untuk usia yang hilang atau tidak sah, usia di bawah 25 tahun, atau usia di bawah minimum lokal yang lebih tinggi. Permainan yang hilang pemberitahuan atau entri usia akan dihapus. Eksploitasi seksual anak di bawah umur, gambar intim tanpa persetujuan dan konten ilegal lainnya dilarang.

Sebelum mengirim game atau pembaruan secara manual maupun melalui AI, periksa izin, batasan wilayah dan usia serta alur Cenaca Checkout. Untuk game perjudian, cocokkan tiap informasi yang ditampilkan sebelum taruhan, termasuk odds, probabilitas dan syarat menang, dengan cara kerja game. Hentikan pengiriman jika ada yang kurang atau tidak sesuai. Untuk game dewasa, uji kolom usia yang kosong, usia yang tidak valid, usia 24 tahun dan usia yang memenuhi syarat. Pastikan konten dewasa tidak dimuat sebelum pemain lolos pemeriksaan.

Jika saldo positif setelah denda kurang dari biaya jaringan, semuanya didonasikan ke alamat biaya jaringan. Biaya layanan dan penerimaan kreator nol. Jika sama, penyelesaian normal.

## diterbitkan dengan sebuah AI Agen

Semua kreator dapat menerbitkan game perjudian di wilayah yang mengizinkannya secara hukum setelah memperoleh izin yang diperlukan. Umumkan odds, probabilitas, syarat menang, biaya dan aturan pembayaran sebelum pemain bertaruh. Semua pembayaran pemain wajib melalui Cenaca Checkout.

Untuk game selain perjudian, kreator dengan hak istimewa tidak perlu menyerahkan bukti kualifikasi operasional setempat kepada Cenaca sebelum penerbitan. Aturan perjudian berlaku sama bagi semua kreator. Status maupun persetujuan dari platform tidak menggantikan izin yang diwajibkan oleh hukum.

Sebelum mengirim game atau pembaruan secara manual maupun melalui AI, periksa izin, batasan wilayah dan usia serta alur Cenaca Checkout. Untuk game perjudian, cocokkan tiap informasi yang ditampilkan sebelum taruhan, termasuk odds, probabilitas dan syarat menang, dengan cara kerja game. Hentikan pengiriman jika ada yang kurang atau tidak sesuai. Untuk game dewasa, uji kolom usia yang kosong, usia yang tidak valid, usia 24 tahun dan usia yang memenuhi syarat. Pastikan konten dewasa tidak dimuat sebelum pemain lolos pemeriksaan.

Untuk Sites Hosting mengikuti situs-dns. Direct IP hosting · Sambungkan ke MCP endpoint di bawah ini. Memulai, kirim pemberitahuan yang dimulakan, kemudian meminta alat/list. Menggunakan alat/call dengan nama alat dan argumen yang tepat. Mulai dengan tidak ada kredensial. Panggil begin_creator_authorization dengan game_name, prefix, domain_mode dan server_ip. Gunakan yang sudah ada untuk domain yang sudah dimiliki. Untuk edisi termasuk game_id asli.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Buka dengan tepat verification_url, termasuk kueri, dalam pengguna biasa Cenaca Menggunakan Browser Profile Jika Anda keluar, masuk di sana; sesi yang ada segera dilanjutkan. Dalam rincian koneksi Agen, baca browser_receipt secara pribadi, lalu hubungi finish_creator_authorization dengan itu dan kode device_code yang cocok. CLI lokal menerima kutipan secara otomatis ketika dibuka di komputer yang sama. Baca owner_cid dari jawabannya. Membuka homepage atau polling dengan device_code saja meninggalkan tugas yang menunggu. Tugas berakhir dalam 10 menit; token pemegang satu permainan berlangsung selama satu jam. Jangan pernah berbagi rahasia di chat atau log.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

Untuk Sites Hosting mengikuti situs-dns. Hosting IP langsung · Panggilan prepare_domain_registration. Jika already_registeredGunakan kembali domain tersebut. Jika tidak, kirimkan lengkap owner_cid dan hostname ke pengguna dan meminta ‘Registrasi domain ini di bawah ini CID?’ Tunggu untuk YES eksplisit, lalu hubungi register_game_domain dengan confirmed_cid dan ini confirmation_id. Menggunakan bind_game_domain Status Poll setiap lima detik; hanya state=ready yang dapat dipilih. Berhenti setelah 10 menit dan lanjutkan pada domain yang sama. Bind hanya menggunakan IP yang diizinkan. Untuk mengubah target yang dikonfigurasi, pemilik menggunakan Domains & DNS. Pilih domain sebelum menerbitkan. Bacaan category_options Media yang ada dari get_publishing_context· Menyimpan kunci server game yang ada. Mengirimkan kunci hanya ketika mengatur backend untuk pertama kalinya.

Unggah satu sampul utama dan 1–5 gambar promosi sesuai urutan tampilan. Anda juga dapat menambahkan satu video MP4 hingga 64 MiB. Jika tersedia, pemutar video ditampilkan lebih dulu; jika tidak, gambar promosi pertama ditampilkan.

Gunakan rasio 16:10 untuk kartu dan sampul utama gim (misalnya 1920 × 1200 / 2560 × 1600 piksel), serta 16:9 untuk gambar dan video promosi (1080P (1920 × 1080) / 2K (2560 × 1440) piksel). Saat ditampilkan, media dipangkas dari tengah. Media yang lebih sempit dipotong di atas dan bawah, sedangkan yang lebih lebar dipotong di kedua sisi.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Tempatkan seluruh judul gim, logo, dan teks penting di separuh atas sampul setelah dipangkas. Pada sampul 2560 × 1600 piksel, tepi bawah elemen tersebut sebaiknya berada di atas garis tengah, yaitu 800 piksel dari atas. Separuh bawah diberi gradasi gelap dan menampilkan nama gim, ringkasan, serta harga.

Kirim original_price dan price sebagai string desimal USD, maksimal enam angka desimal dan masing-masing paling tinggi 1.000.000. Harga awal harus sama dengan atau lebih tinggi dari harga saat ini. Atur price ke 0 untuk bermain gratis, termasuk promosi dengan harga awal positif. Harga saat ini yang positif minimal 0,01. Periksa akses pemain yang kembali melalui platform atau /developer/v1/access/verify. Akses gratis tidak memerlukan pesanan berbayar.

Riwayat pembelian hanya dapat dilihat oleh pemilik akun. Pembelian yang terkonfirmasi atau peluncuran pertama yang berhasil saat game yang dipublikasikan berharga nol memberikan akses berkelanjutan kepada CID Anda. Hak ini tetap berlaku ketika harga atau pemilik berubah. Melihat halaman, menyimpan favorit atau membeli item di dalam game tidak membuka game tersebut. Game yang ditangguhkan atau ditarik dapat tetap tercatat saat tidak dapat dimainkan.

Staging memegang hingga 50 MiB per kreator. Setelah mencapai kapasitas, file sementara yang terakhir diunggah setidaknya 24 jam yang lalu dapat dikembalikan. Upload ulang original jika ID upload telah berakhir. Gambar-gambar yang dipublikasikan masih tersedia. Upload logo (512 KiB maksimum) dan 1-5 gambar (1 MiB masing-masing), PNG, JPEG atau WebP. Gunakan upload_game_media sekali per file dengan kind=logo atau promosi dan raw base64 dalam data. Mengirimkan ID yang dikembalikan sebagai logo_upload dan promotional_images:[{upload_id:...}]. Untuk gambar promosi yang ada gunakan {id:...}. Gunakan 1-3 nilai kategori yang berbeda persis seperti yang dikembalikan. Nama: hingga 80 karakter; deskripsi: sampai 4000. Set integration_confirmed=true hanya setelah pengujian, lalu hubungi prepare_game_publication.

Sebelum EACH publikasi atau pembaruan, hubungi prepare_game_publication dengan daftar akhir lengkap. Kirim full owner_cid, game_name dan game_url dalam obrolan dan tanyakan: ‘Berbagi permainan ini di bawah CID ini?’ Kesunyian, konfirmasi domain sebelumnya atau rilis sebelumnya tidak cukup. Kemudian panggilan publish_game dengan bidang yang identik ditambah confirmed_cid dan confirmation_id. Jika turun, maka berhentilah Jika rincian, akun atau sesi berubah, atau konfirmasi sepuluh menit berakhir, persiapkan dan tanyakan lagi. Periksa diterbitkan, game_id dan revisi setelah penerbitan.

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

Alternatif CLI (Node 20+): download publisher.mjs dan publish-example.mjs bersama-sama. Letakkan JSON di bawah sebelah gambar Anda, ganti sampel IP dan file, dan jalankan perintah dalam urutan. Set CENACA_PUBLISH_STATE_DIR menjadi satu direktori pribadi per game di luar repositori dan webroot. Langkah kunci menulis game-server.env di sana. Instal di backend terpercaya, uji login dan checkout, lalu ubah integration_confirmed menjadi true sebelum mengirim.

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

CLI membuka browser default pada komputer yang menggunakannya. Tanda-tanda di sana hanya jika diperlukan. Untuk agen remote, gunakan metode penerimaan browser/MCP di atas dalam profil browser pengguna. Untuk domain dan submit, berjalan sekali tanpa CID untuk mendapatkan pertanyaan; kirimkan di chat dan tunggu. Hanya setelah konfirmasi rerun dengan CID lengkap yang dikonfirmasi sebagai argumen terakhir. Jika jawaban hilang, periksa status domain atau get_integration_status sebelum memutuskan apakah harus retry.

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

## Menghubungkan permainan yang di host pada Sites

Menerbitkan permainan di Sites. Daftar atau pilih sendiri Cenaca Untuk domain Dalam pengaturan domain khusus situs yang diterbitkan, tambahkan nama host permainan penuh tanpa https:// atau jalur. Menyimpan catatan DNS yang dikeluarkan untuk nama host tersebut.

Dalam domain dan DNSPilih Configure DNS terhubung ke Sites. Pasang baris ke atas untuk Sites Dalam dialog : CNAME, TXT, TXT. Pada setiap baris, salin nama host ke kotak kiri dan nilai ke kotak kanan. Jika Sites menunjukkan hanya dua baris, biarkan pasangan terakhir kosong. Save, kemudian kembali ke Sites dan mengkonfirmasi bahwa Anda telah menambahkan rekaman. Hanya langkah otorisasi agen yang membutuhkan URL situs asli yang dipublikasikan.

Untuk agen, mulai sesi creator dengan bidang di bawah ini. Konfirmasi CID lengkap sebelum pendaftaran. Tambahkan nama host terdaftar ke proyek ini menggunakan kreator Sites konektor atau pengaturan. melewati dirinya validation_records Tidak berubah menjadi bind_game_domain. Untuk mengganti target yang sudah ada, gunakan prepare_sites_binding dengan catatan tersebut, tunjukkan CID, target lama dan baru kepada pemilik, lalu kirimkan catatan dan konfirmasi yang sama setelah disetujui. Gunakan kembali pengikat yang identik pada retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Poll setiap 5 detik. sekali dns_ready Itu benar, mengkonfirmasi DNS Rekor di Sites atau memperbarui status custom-domain di sana. Tunggu HTTPS dan state=ready, buka permainan menggunakan URL kustom, lalu pilih untuk diterbitkan. Jika menunggu, periksa nama TXT yang tepat, nilai dan status sertifikat penyedia; lanjutkan dengan domain yang sama. Simpan kredensial dan verifikasi pesanan di backend terpercaya. Domain binding saja tidak mempublikasikan daftar. Konfirmasi CID secara terpisah sebelum publikasi. Saat melepaskan, hapus nama host dari situs Anda juga.

## Mengambil alih permainan yang sudah ada setelah transfer kepemilikan

1. Identifikasi permainan asli. Di Akun Pemilik Baru → Permainan Saya, buka Edit dan salin UUID setelah #games/ dari URL. Rekam URL permainan yang tepat, prefix, port dan status daftar saat ini. ID permainan yang sama, domain, target DNS dan pembelian pemain membawa. Daftar langsung tetap hidup; draft atau daftar yang ditangguhkan mempertahankan statusnya. Transfer ini membatalkan kunci permainan mantan pemilik, beasiswa AI dan sesi login game. Akun hosting, kode sumber, akses server dan database pesanan game sendiri harus diserahkan secara terpisah.

2. Mulai otorisasi pembuat baru untuk UUID tersebut. Untuk domain yang dikelola, gunakan domain_mode="existing" dan prefix saat ini. Omit server_ip untuk domain yang sudah dikonfigurasi. Supply port hanya untuk port non-standar HTTPS. Untuk daftar warisan yang didukung di host eksternal, berikan game_id dan game_url yang disimpan dengan tepat tanpa prefiks yang dikelola. Ubah semua nilai sampel di bawah ini. Buka verification_url yang tepat di profil browser pemilik baru dan periksa CID lengkap yang ditampilkan di sana.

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

3. Dalam tugas browser yang sama, dapatkan browser_receipt dari rincian koneksi Agent. Mengirimnya secara pribadi dengan device_code yang cocok untuk finish_creator_authorization. Hasil menunggu berarti menunggu interval yang dikembalikan (biasanya 5 detik); tugas berakhir setelah 10 menit. Pada persetujuan, gunakan access_token sebagai Bearer untuk get_publishing_context. Perbandingan owner_cid, game_id, game_url dan, untuk domain yang dikelola, domain.game dan domain.state (siap). Tunjukkan CID lengkap dan permainan kepada pengguna dan konfirmasi penerima yang dimaksudkan sebelum mengubah kredensial. Jika ada yang berbeda, hentikan dan buka kembali tugas baru dengan akun yang benar. Reauthorize setelah token expiry (satu jam) atau browser log out.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Pada backend terpercaya, periksa server_key_configured. Jika salah, hubungi issue_game_server_key dengan rotate=false sekali. Mengembalikan barang yang dikembalikan server_key Secara pribadi sebagai CENACA_GAME_KEY Di samping yang asli CENACA_GAME_ID, memperbarui setiap instansi backend game dan mengisi ulang layanan. Menyimpan database pesanan dan pemenuhan yang ada. Kunci tersebut hanya dikembalikan pada saat penerbitan. Jika sudah dikonfigurasi, gunakan kembali kunci yang diinstal oleh pemilik baru. Jika hilang, hilang atau tanggapan pengumuman dihentikan, baca ulang konteks dan tanyakan pada pemilik sebelum berputar = benar; rotasi membatalkan sesi permainan aktif. Simpan kunci, token dan catatan dari chat, client builds, Git dan log. Jika pemilik tidak memiliki akses ke host game, laporkan bahwa instalasi backend sedang berlangsung.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Opsi CLI pada komputer pemilik baru: gunakan argumen dari contoh mulai sebagai handover.json. Gunakan CENACA_PUBLISH_STATE_DIR pribadi segar di luar proyek dan web root. Dengan publisher.mjs dan publish-example.mjs bersama, menjalankan otorisasi, kemudian status. Setelah mengkonfirmasi CID, jalankan kunci hanya ketika server_key_configured palsu. Instal game-server.env pribadi yang dihasilkan pada backend resmi; lanjutkan dengan langkah 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Periksa dari URL permainan publik. Gunakan login pemain baru, tukar kode baru dengan kunci baru melalui /developer/v1/access/exchangeSetelah itu panggilan /developer/v1/access/verify. Periksa ID permainan, CID pemain dan bendera yang diizinkan. Untuk permainan berbayar, periksa bahwa pembeli yang ada mempertahankan akses dan akun yang tidak dibayar tetap terkunci. Di mana checkout digunakan, ikuti bagian pembayaran dengan pesanan uji saja; periksa pencarian pesanan dan pengiriman idempotent tanpa memberikan item nyata atau mengirimkan dana. Akhirnya baca get_integration_status dan konfirmasi status daftar yang diharapkan. Laporkan ID permainan, CID, URL, cek yang berlalu dan apa pun yang belum terverifikasi. server_key_configured=true saja hanya membuktikan platform yang mengeluarkan kunci.

Jika otorisasi mengembalikan 401/403, periksa CID yang ditandatangani, kutipan tugas dan token kedaluwarsa. Untuk 404/409, periksa UUID asli, prefiks, URL, port dan pemilik domain di My Games dan Domains & DNS. Jika HTTPS gagal, periksa target DNS, sertifikat dan layanan game yang ada sebelum mengubah apa pun. Sebuah transfer saja tidak memerlukan pendaftaran domain, pengikat, upload gambar atau publish_game. Simpan draft atau status ditangguhkan dan gunakan saluran dukungan untuk penangguhan. Jika pemilik baru secara terpisah meminta untuk mengubah dan mempublikasikan daftar, ikuti bagian penerbitan dan mendapatkan konfirmasi baru untuk tindakan itu.

## Pemain login dan akses

Gunakan gateway.mjs dengan gateway-nginx.conf, atau menerapkan cek yang sama di backend Anda. Konfigurasi GAME_URL Untuk pendaftaran yang tepat HTTPS URL, CENACA_GAME_ID dan CENACA_GAME_KEY pada server tersebut. Menghubungkan gateway dan game backend ke loopback. Melindungi halaman game, API, aset dan download opsional di sumbernya. Proxy HTTPS publik harus menggantikan header identitas yang masuk. Simpan cookie hanya untuk host, HttpOnly dan Secure.

Untuk setiap login, generasikan status browser baru dan S256 PKCE verifier/challenge. Kirimkan browser ke /authorize. Pada /cenaca/callback perbandingan status dan pertukaran kode satu penggunaan dan verifier di server. Periksa token akses untuk game yang diminta dan CID saat ini pada permintaan yang dilindungi. Perbolehkan bermain hanya ketika diperbolehkan = benar. Sesi yang tidak diakui atau berakhir membutuhkan login; permainan tertutup mengharuskan pemain untuk membukanya di Cenaca. Jangan pernah mempercayai alamat, CID atau tanda keberhasilan yang disediakan oleh browser.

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

## Checkout, receipts dan fulfillment

Pembayaran pemain dengan uang sungguhan wajib melalui Cenaca Checkout resmi. Operator game (kreator) dilarang menagih secara pribadi, meminta transfer langsung ke dompet, memakai saluran pembayaran pihak ketiga, atau menghindari layanan resmi dengan cara lain.

Tanda tangan masuk hanya memverifikasi identitas. Setiap kali membeli, periksa game, barang, dan jumlah di kasir resmi Cenaca lalu konfirmasi dengan kata sandi keamanan. Pembayaran diambil dari saldo tersedia CID saat ini.

Jika game mendukung penarikan dana dan Anda ingin menarik dana, Anda wajib mengajukan permintaan dalam 24 jam sejak setiap isi ulang saldo dalam game dikonfirmasi. Permintaan yang terlambat tetap diterima, tetapi Cenaca tidak dapat menjamin penanganan cepat atas sengketa yang timbul akibat keterlambatan tersebut. Pemain dapat mengisi saldo dalam game melalui Cenaca Checkout resmi. Jika game mendukung penarikan, kreator wajib segera mengirim pembayaran ketika pemain meminta penarikan. Seluruh jumlah yang terutang harus masuk ke saldo Cenaca untuk CID pemain dalam 24 jam sejak permintaan awal. Persetujuan atau pengiriman transaksi saja tidak cukup. Penyelesaian dana platform tidak memperpanjang tenggat. Setiap isi ulang memiliki tenggat tersendiri. Isi ulang berikutnya tidak mengubah tenggat sebelumnya. Keterlambatan pengajuan tidak membebaskan kreator dari kewajiban membayar dan tidak memperpanjang masa pengaduan untuk pesanan standar, yaitu 72 jam sejak pembayaran dikonfirmasi. Jika masa itu telah berakhir, hubungi tim dukungan dengan menyertakan ID pesanan.

Kreator dilarang menunda pembayaran dengan alasan menunggu penyelesaian transaksi, kekurangan dana atau alasan serupa. Jangan pernah mewajibkan isi ulang, uang jaminan atau biaya pembukaan blokir sebagai syarat penarikan.

Verifikasi CID penerima lalu gunakan alamat setoran tetap terkini di jaringan pilihan. Periksa jumlah bersih setelah biaya Relay. Salah kirim tidak melunasi kewajiban. Kreator menanggung kerugian dan biaya pemulihan.

Periksa kembali CID sebelum membayar. Untuk setiap jaringan, tokens mencantumkan token yang dapat dikirim dan settlementToken menunjukkan token yang dikreditkan setelah biaya. Alamat lama mempertahankan token semula. Jika alamat atau token berubah, periksa ulang. Rekonsiliasi transfer sebelumnya sebelum mencoba lagi.

Saat pemain menarik dana, kreator wajib mencari alamat Relay untuk CID terverifikasi lalu membayar dari dompet eksternal miliknya sendiri. Simpan nomor, jaringan, kedua alamat, jumlah dan hash. Hanya nilai bersih yang diterima dihitung. Jika dana dilaporkan belum diterima, cara lain dianggap belum dibayar.

Setiap pembayaran harus selesai di tab baru Cenaca Checkout. Biarkan tab game terbuka. Jika diblokir, tampilkan tautan dengan target="_blank" dan rel="noopener noreferrer". Periksa pembayaran di server sebelum menyerahkan pembelian.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

Untuk setiap pembelian akses atau item game, arahkan pemain ke checkout_url lengkap dari pesanan itu. Halaman pembayaran ada di https://game.cenaca.com/checkout. ID pesanan berada setelah # dan kode QR membuka pesanan yang sama.

Gunakan sdk.mjs dan Node 24+ example.mjs yang dapat dijalankan. Set CENACA_ORDERS_DB ke jalur mutlak pada penyimpanan persisten pribadi. Harga dan item berasal dari katalog server Anda. Pertahankan order_ref dan pemain yang diharapkan CID, permainan, item dan jumlah sebelum membuat pesanan. Untuk melakukan retry untuk pembelian yang sama harus menggunakan order_ref. Kirim pemain ke checkout_url yang dikembalikan untuk mengkonfirmasi pada Cenaca. Gunakan saldo Cenaca dengan currency USD dan maksimal enam desimal. Game dilarang meminta kata sandi keamanan, atau kunci privat.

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

Periksa tanda terima di server secara berkala. Cocokkan id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose dengan catatan pembelian yang tersimpan. Untuk 1.50 USD, nilai yang diharapkan adalah amount_micros="1500000". Berikan item nyata hanya jika status=paid, purpose=item, test_mode=false. Gunakan ID tanda terima unik dan simpan inventaris serta pemenuhan dalam satu transaksi. Untuk pending/processing, terus periksa di latar belakang meski peramban ditutup. Untuk expired/cancelled, jangan kirim item. Jangan pernah percaya URL pengembalian. Kirim item segera setelah pembayaran dikonfirmasi, tanpa menunggu pencairan kreator.

Untuk publikasi manual, pilih domain siap, buka kunci Server dalam formulir daftar, generasikan kunci dan instal di backend Anda. Ini menciptakan draft pribadi; membuka kembali domain menggunakan ID game yang sama. Untuk publikasi agen, gunakan issue_game_server_key setelah memilih domain. Periksa checkout dari draft session pemilik. Contoh-contoh yang disertakan GET /player, POST /shop/checkout dengan {"sku": "map-pack"} dan POST /shop/status Di belakang gateway. Kirim permintaan dari halaman permainan. Gunakan checkout_url yang dikembalikan di browser dan buka kembali permainan untuk menyesuaikan. Uji coba yang dibayar harus meninggalkan owns_map_pack false.

Tetapkan harga dalam USD. Token sekunder dipotong lebih dahulu, lalu token utama jika perlu. Penyelesaian menggunakan jumlah USDT dan USDC yang dibayar. Denda dan biaya jaringan dibagi secara proporsional sebelum biaya layanan. Selisih kurs tidak diganti.

Saat pembayaran saldo diterima, pesanan terikat pada CID kreator awal. Setelah game dialihkan, hanya pesanan baru yang menjadi hak pemilik baru.

Tarif standar 10% dan tarif promo 5%. Denda lalu biaya jaringan (minimal 0,50 USD) dipotong sebelum tarif pesanan diterapkan pada sisa saldo.

Pendapatan bersih dalam USDT/USDC masuk ke PDA Solana milik CID tersebut. Setiap pesanan biasa dipantau selama 72 jam sejak pembayaran dikonfirmasi. Pengaduan atau pembekuan manual menghentikan hitungan sampai semua penahanan dicabut. Pesanan istimewa langsung masuk antrean penyelesaian setelah konfirmasi pembayaran.

Jika saldo positif setelah denda kurang dari biaya jaringan, semuanya didonasikan ke alamat biaya jaringan. Biaya layanan dan penerimaan kreator nol. Jika sama, penyelesaian normal.

## Integrasi penarikan dan pengaduan keterlambatan

Jika game mendukung penarikan dana dan Anda ingin menarik dana, Anda wajib mengajukan permintaan dalam 24 jam sejak setiap isi ulang saldo dalam game dikonfirmasi. Permintaan yang terlambat tetap diterima, tetapi Cenaca tidak dapat menjamin penanganan cepat atas sengketa yang timbul akibat keterlambatan tersebut. Pemain dapat mengisi saldo dalam game melalui Cenaca Checkout resmi. Jika game mendukung penarikan, kreator wajib segera mengirim pembayaran ketika pemain meminta penarikan. Seluruh jumlah yang terutang harus masuk ke saldo Cenaca untuk CID pemain dalam 24 jam sejak permintaan awal. Persetujuan atau pengiriman transaksi saja tidak cukup. Penyelesaian dana platform tidak memperpanjang tenggat. Setiap isi ulang memiliki tenggat tersendiri. Isi ulang berikutnya tidak mengubah tenggat sebelumnya. Keterlambatan pengajuan tidak membebaskan kreator dari kewajiban membayar dan tidak memperpanjang masa pengaduan untuk pesanan standar, yaitu 72 jam sejak pembayaran dikonfirmasi. Jika masa itu telah berakhir, hubungi tim dukungan dengan menyertakan ID pesanan.

Kreator dilarang menunda pembayaran dengan alasan menunggu penyelesaian transaksi, kekurangan dana atau alasan serupa. Jangan pernah mewajibkan isi ulang, uang jaminan atau biaya pembukaan blokir sebagai syarat penarikan.

Ajukan keberatan lewat riwayat pengeluaran dalam 72 jam setelah pembayaran dikonfirmasi, termasuk untuk penyelesaian instan. Pembekuan menjeda penyelesaian biasa tanpa memperpanjang batas waktu keberatan. Setelah itu, hubungi dukungan dengan nomor pesanan. Hak hukum Anda tetap berlaku.

Jika jumlah penuh belum diterima dari operator game dalam 24 jam sejak permintaan penarikan, segera ajukan keberatan ke Cenaca. Buka Pusat akun → Riwayat pengeluaran, pilih pesanan isi saldo terkait, lalu ajukan keberatan dan tulis alasannya. Cantumkan waktu dan zona waktu, jumlah, jaringan, dan ID penarikan jika ada.

Sebelum mengkreditkan saldo, verifikasi game, buyer_cid, order_ref, item dan amount_micros di server. Pastikan currency=USD, purpose=item, status=paid dan test_mode=false. Catat dan kreditkan pesanan sekali saja. Untuk penarikan, cadangkan dana secara atomik dan simpan waktu awal, saldo, nominal, jaringan, CID terverifikasi dan alamat Relay. Gunakan ID yang sama tanpa pembayaran ganda atau mengulang batas 24 jam.

Bedakan diminta, diproses dan diterima. Simpan referensi setelah disiarkan dan periksa transaksi asal jika waktu habis. Tandai lunas hanya setelah konfirmasi final untuk jaringan, token, jumlah diterima dan tujuan. Jika gagal tanpa pembayaran sudah pasti, lepaskan cadangan di buku yang dapat diaudit atau lanjutkan aman dengan permintaan asal. Biarkan hasil tidak pasti menunggu pencocokan. Kasir menagih pemain, kreator membayar penarikan dari dana sendiri. Batch pencairan bukan bukti dana diterima pemain.

Verifikasi CID penerima lalu gunakan alamat setoran tetap terkini di jaringan pilihan. Periksa jumlah bersih setelah biaya Relay. Salah kirim tidak melunasi kewajiban. Kreator menanggung kerugian dan biaya pemulihan.

Periksa kembali CID sebelum membayar. Untuk setiap jaringan, tokens mencantumkan token yang dapat dikirim dan settlementToken menunjukkan token yang dikreditkan setelah biaya. Alamat lama mempertahankan token semula. Jika alamat atau token berubah, periksa ulang. Rekonsiliasi transfer sebelumnya sebelum mencoba lagi.

Saat pemain menarik dana, kreator wajib mencari alamat Relay untuk CID terverifikasi lalu membayar dari dompet eksternal miliknya sendiri. Simpan nomor, jaringan, kedua alamat, jumlah dan hash. Hanya nilai bersih yang diterima dihitung. Jika dana dilaporkan belum diterima, cara lain dianggap belum dibayar.

Alamat publik dan CID dapat dikaitkan dengan transfer, profil dan publikasi lain. Alamat singkat bukan anonimisasi. Setiap kreator bisa melihat alamat setoran tetap CID mana pun untuk pembayaran dan sengketa dengan CID lengkap, tanpa pesanan atau sesi aktif. Dompet login, email dan saldo tidak ditampilkan. Ungkapkan penggunaan sebelum peserta masuk. Penerus membatasi akses arsip dan tidak memakai data pemenuhan untuk pemasaran lain.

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

Untuk mencocokkan pembayaran, kreator yang memberikan CID, alamat pengirim, jaringan, token, dan jumlah persis yang dikirim dapat melihat hash, waktu, status, dan dana bersih terkonfirmasi dari transfer Relay yang cocok. Saldo dan informasi masuk tidak ditampilkan.

Gunakan jumlah sebelum biaya. Hilangkan txHash untuk semua hasil atau isi hash transaksi asal untuk satu transfer. Hanya credited yang memastikan dana masuk. Cocokkan token dan jumlah bersih dengan tagihan. Hitung tiap pasangan jaringan dan hash sekali saja. Hasil kosong atau terlambat tidak membuktikan kegagalan. Periksa sebelum mengirim lagi.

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

Dengan data terisolasi, uji bukti isi saldo ganda, klik penarikan berulang, mulai ulang setelah siaran, pembayaran sebagian, jaringan atau tujuan salah, dan tidak diterima pada 24 jam. Periksa saldo, pembayaran paling banyak sekali dan status pemain. Tampilkan jalur keberatan dan sediakan bukti permintaan walau tanpa hash. Sertakan waktu dan zona asal, ID pesanan dan penarikan, jumlah dan jaringan. Jangan sertakan rahasia atau catatan pemain lain.

Jika terkait beberapa isi saldo, cantumkan semua nomor pesanan dan ajukan keberatan pada setiap pesanan yang pencairannya perlu ditahan. Jika tidak dapat masuk, pesanan tidak ditemukan, atau ada bukti baru setelah putusan, segera hubungi Pusat bantuan. Kirim CID, game dan bukti secara pribadi. Laporan dapat dibuat tanpa hash. Jangan publikasikan kunci, frasa pemulihan, kode atau data pribadi yang belum disamarkan.

## Game perjudian, hadiah dan penarikan dana pemain

Semua kreator dapat menerbitkan game perjudian tanpa hak istimewa. Cenaca dan kreator hanya boleh menawarkan atau mempromosikannya di wilayah yang mengizinkan kegiatan tersebut secara hukum dan setelah memperoleh semua izin yang diperlukan. Kedua pihak wajib mematuhi hukum di tempat mereka beroperasi dan di lokasi pemain.

Sebelum pemain bertaruh, jelaskan secara terbuka aturan lengkap, jenis taruhan, batas minimum dan maksimum, rasio pembayaran (odds) setiap taruhan, probabilitas setiap hasil dan peluang menang beserta cara menghitungnya, syarat menang, kalah dan seri, perhitungan serta pembagian hadiah, persentase pengembalian teoretis kepada pemain (RTP) jika berlaku, semua biaya, cara penyelesaian taruhan dan ketentuan penarikan. Jelaskan penanganan gangguan, kesalahan, pembatalan dan sengketa. Pemain harus dapat membaca aturan kapan saja selama bermain.

Jika probabilitas berubah sesuai tindakan pemain, data waktu nyata atau faktor lain, jelaskan faktor yang memengaruhinya dan cara menghitungnya. Tandai perkiraan dengan jelas dan jangan pernah menyajikannya sebagai probabilitas pasti.

Game wajib berjalan sesuai aturan yang diumumkan. Dilarang memberikan informasi palsu tentang odds, probabilitas atau RTP, memanipulasi hasil atau angka acak, maupun diam-diam mengubah peluang menang berdasarkan identitas, saldo, riwayat menang atau kalah, atau jumlah setoran pemain. Jangan mengubah odds, syarat menang atau aturan penyelesaian taruhan yang telah diterima. Dilarang menggunakan pemain fiktif, memalsukan catatan kemenangan atau transaksi, menyembunyikan ketentuan yang memengaruhi pembayaran, maupun menjanjikan keuntungan pasti, jaminan modal atau imbal hasil tanpa risiko.

Peringatkan pemain dengan jelas bahwa seluruh uang taruhan bisa hilang. Dilarang menyediakan layanan perjudian bagi siapa pun yang berusia di bawah 25 tahun atau belum memenuhi batas usia setempat yang lebih tinggi. Jangan mendorong pemain untuk meminjam uang demi bertaruh, terus bertaruh untuk menutup kerugian atau membelanjakan uang secara berlebihan.

Untuk setiap taruhan, simpan versi aturan yang berlaku, odds, informasi probabilitas yang ditampilkan, jumlah yang disetujui pemain, sumber hasil dan dasar perhitungan pembayaran. Tinjau kasus koneksi terputus, hasil seri, pembatalan atau sengketa hasil sesuai aturan yang diumumkan sebelum taruhan. Dilarang mengenakan biaya tambahan secara surut.

Pembayaran pemain dengan uang sungguhan wajib melalui Cenaca Checkout resmi. Operator game (kreator) dilarang menagih secara pribadi, meminta transfer langsung ke dompet, memakai saluran pembayaran pihak ketiga, atau menghindari layanan resmi dengan cara lain.

Siapkan dana hadiah yang cukup sebelum menerima taruhan atau pendaftaran. Setelah hasil diverifikasi, hadiah dapat dikreditkan ke saldo dalam game sesuai aturan yang diumumkan. Transfer otomatis kepada pemain saat permainan berakhir tidak diwajibkan. Masa pemantauan 72 jam untuk pesanan standar tidak memperpanjang batas waktu penarikan.

Jika game mendukung penarikan dana dan Anda ingin menarik dana, Anda wajib mengajukan permintaan dalam 24 jam sejak setiap isi ulang saldo dalam game dikonfirmasi. Permintaan yang terlambat tetap diterima, tetapi Cenaca tidak dapat menjamin penanganan cepat atas sengketa yang timbul akibat keterlambatan tersebut. Pemain dapat mengisi saldo dalam game melalui Cenaca Checkout resmi. Jika game mendukung penarikan, kreator wajib segera mengirim pembayaran ketika pemain meminta penarikan. Seluruh jumlah yang terutang harus masuk ke saldo Cenaca untuk CID pemain dalam 24 jam sejak permintaan awal. Persetujuan atau pengiriman transaksi saja tidak cukup. Penyelesaian dana platform tidak memperpanjang tenggat. Setiap isi ulang memiliki tenggat tersendiri. Isi ulang berikutnya tidak mengubah tenggat sebelumnya. Keterlambatan pengajuan tidak membebaskan kreator dari kewajiban membayar dan tidak memperpanjang masa pengaduan untuk pesanan standar, yaitu 72 jam sejak pembayaran dikonfirmasi. Jika masa itu telah berakhir, hubungi tim dukungan dengan menyertakan ID pesanan.

Kreator dilarang menunda pembayaran dengan alasan menunggu penyelesaian transaksi, kekurangan dana atau alasan serupa. Jangan pernah mewajibkan isi ulang, uang jaminan atau biaya pembukaan blokir sebagai syarat penarikan.

Verifikasi CID penerima lalu gunakan alamat setoran tetap terkini di jaringan pilihan. Periksa jumlah bersih setelah biaya Relay. Salah kirim tidak melunasi kewajiban. Kreator menanggung kerugian dan biaya pemulihan.

Periksa kembali CID sebelum membayar. Untuk setiap jaringan, tokens mencantumkan token yang dapat dikirim dan settlementToken menunjukkan token yang dikreditkan setelah biaya. Alamat lama mempertahankan token semula. Jika alamat atau token berubah, periksa ulang. Rekonsiliasi transfer sebelumnya sebelum mencoba lagi.

Saat pemain menarik dana, kreator wajib mencari alamat Relay untuk CID terverifikasi lalu membayar dari dompet eksternal miliknya sendiri. Simpan nomor, jaringan, kedua alamat, jumlah dan hash. Hanya nilai bersih yang diterima dihitung. Jika dana dilaporkan belum diterima, cara lain dianggap belum dibayar.

Sebelum mengkreditkan saldo, verifikasi game, buyer_cid, order_ref, item dan amount_micros di server. Pastikan currency=USD, purpose=item, status=paid dan test_mode=false. Catat dan kreditkan pesanan sekali saja. Untuk penarikan, cadangkan dana secara atomik dan simpan waktu awal, saldo, nominal, jaringan, CID terverifikasi dan alamat Relay. Gunakan ID yang sama tanpa pembayaran ganda atau mengulang batas 24 jam.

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

Bedakan diminta, diproses dan diterima. Simpan referensi setelah disiarkan dan periksa transaksi asal jika waktu habis. Tandai lunas hanya setelah konfirmasi final untuk jaringan, token, jumlah diterima dan tujuan. Jika gagal tanpa pembayaran sudah pasti, lepaskan cadangan di buku yang dapat diaudit atau lanjutkan aman dengan permintaan asal. Biarkan hasil tidak pasti menunggu pencocokan. Kasir menagih pemain, kreator membayar penarikan dari dana sendiri. Batch pencairan bukan bukti dana diterima pemain.

## Pemecahan Masalah dan Verifikasi

Meski berstatus HTTP 200, respons JSON-RPC bisa memuat error atau result.isError. Periksa structuredContent.error.status dan pesannya. Pada 400, periksa argumen dan nilai kategori persisnya. Jika prefiks sudah terpakai atau terjadi 409, baca konteks saat ini. Pakai kembali domain milik Anda. Untuk nama atau tujuan baru, mintalah persetujuan baru di peramban. Jika DNS masih tertunda, periksa IP publik, DNS otoritatif, dan TLS host secara terpisah. Lanjutkan draf yang sama setelah propagasi.

401: memperbarui sesi pemain yang benar atau pemberian pencipta. 402: Buka halaman platform unlock. 403: periksa pemilik, diberikan permainan, suspensi dan persetujuan; berhenti jika akses ditolak. 413/415: mengubah ukuran atau mengkodekan ulang gambar yang sebenarnya sebagai PNG/JPEG/WebP. 429: memperlambat dan menghormati Retry-After jika ada. Pada timeouts/5xx gunakan bounded backoff. Setelah publikasi yang tidak pasti, baca get_integration_status sebelum mengirimkan ulang. Setelah waktu check-out, periksa pesanan yang disimpan; tidak pernah secara buta memulai pembayaran kedua.

Sebelum rilis, uji login baru, login yang telah habis, URL game langsung, kunci berbayar, checkout uji coba, kuis ulang dan browser tertutup. Mengkonfirmasi kutipan tes tidak pernah memberikan item nyata. Setelah diterbitkan, periksa halaman detail publik dan daftar permainan pencipta. Jika administrator menghapus permainan, gunakan kontak dukungan di bawah ini. Membuat draft lain tidak dapat mengembalikan izinnya.

support@cenaca.com · https://t.me/CenacaGamer

Tanyakan di grup Telegram kami terlebih dahulu, termasuk pertanyaan tentang pesanan, akun dan privasi. Berbagi informasi pribadi dan detail pesanan secara pribadi.

## Contoh dan alat

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
