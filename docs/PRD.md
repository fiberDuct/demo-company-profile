# PRD.md — Indonesian Branch Corporate Website
## Astro + Decap CMS + Cloudflare Pages

**Project type:** Corporate B2B website  
**Market:** Indonesia  
**Business context:** Indonesian branch of a China-based fiber optic cable management products company  
**Status:** Initial architecture approved; detailed implementation and validation pending  
**Document purpose:** Project Research and Development (PRD)

---

# 1. Project Overview

## 1.1 Background

Perusahaan merupakan cabang atau entitas lokal Indonesia dari perusahaan asal Tiongkok yang bergerak di bidang produk fiber optic cable management, termasuk fiber raceway dan produk terkait.

Referensi website perusahaan induk:

https://fiber-raceway.com/

Cabang Indonesia masih berada pada tahap awal pengujian pasar. Website diperlukan untuk membangun kredibilitas, memperkenalkan produk, menyediakan informasi perusahaan lokal, serta membuka saluran komunikasi dengan calon pelanggan bisnis.

Pada tahap awal, proyek belum memiliki anggaran pengembangan dan operasional yang memadai. Karena itu, arsitektur harus mengutamakan biaya rendah tanpa mengorbankan profesionalisme, kemudahan pengelolaan, dan kemampuan untuk berkembang.

## 1.2 Project Goals

1. Membangun website profil perusahaan yang profesional.
2. Memperkenalkan perusahaan dan produk kepada pasar B2B Indonesia.
3. Menyediakan informasi produk yang jelas dan mudah diperbarui.
4. Menyediakan fitur Get a Quote untuk calon pelanggan.
5. Memungkinkan pemilik atau staf non-teknis memperbarui konten tanpa mengedit kode.
6. Meminimalkan biaya hosting dan ketergantungan pada layanan berbayar.
7. Memastikan website memiliki domain sendiri dan HTTPS.
8. Menyediakan fondasi teknis yang dapat dikembangkan ketika bisnis bertumbuh.

## 1.3 Non-Goals for Initial Release

Fitur berikut tidak termasuk kebutuhan wajib pada versi pertama:

- E-commerce dan pembayaran online.
- Akun pelanggan dan autentikasi pengunjung.
- Sistem inventaris atau manajemen stok.
- Sistem CRM internal.
- Database produk relasional yang kompleks.
- Customer portal.
- Kalkulasi harga otomatis.
- Dashboard administrasi khusus yang dibangun dari nol.
- Multi-bahasa penuh, kecuali dikonfirmasi sebagai kebutuhan bisnis awal.
- Integrasi ERP perusahaan induk.

Fitur-fitur tersebut dapat dievaluasi kembali jika kebutuhan bisnis sudah terbukti.

---

# 2. Product and User Requirements

## 2.1 Primary Users

### A. Website Visitor

Pengunjung utama adalah calon pelanggan bisnis, kontraktor, integrator, distributor, atau pihak lain yang membutuhkan produk fiber optic cable management.

Kebutuhan:
- Memahami profil perusahaan.
- Menemukan produk yang relevan.
- Melihat spesifikasi, gambar, dan aplikasi produk.
- Mengetahui cara menghubungi perusahaan.
- Mengirim permintaan penawaran dengan mudah.

### B. Website Owner / Content Editor

Pemilik perusahaan atau staf pemasaran yang tidak harus memiliki keahlian teknis.

Kebutuhan:
- Login ke dashboard pengelolaan konten.
- Mengubah teks dan gambar.
- Menambahkan produk atau kategori konten yang telah disediakan.
- Memperbarui informasi kontak.
- Menambahkan artikel atau proyek jika fitur tersebut tersedia.
- Melihat hasil perubahan di website publik tanpa berurusan dengan kode sumber.

### C. Technical Maintainer

Staf yang menyiapkan website dan menangani kebutuhan teknis.

Tanggung jawab:
- Menyiapkan repository dan deployment.
- Mengembangkan layout, komponen, dan template.
- Mengonfigurasi Decap CMS.
- Menyiapkan autentikasi CMS.
- Menyiapkan endpoint Get a Quote.
- Menangani bug, dependency, dan perubahan arsitektur.
- Memberikan panduan pengelolaan kepada pemilik.

## 2.2 Core User Journeys

### Visitor Journey

1. Pengunjung membuka website melalui domain perusahaan.
2. Pengunjung memahami profil perusahaan dan pasar yang dilayani.
3. Pengunjung menjelajahi kategori dan detail produk.
4. Pengunjung membuka halaman Contact atau Get a Quote.
5. Pengunjung mengisi formulir permintaan penawaran.
6. Sistem memvalidasi permintaan dan meneruskannya ke alamat email perusahaan.
7. Pengunjung menerima konfirmasi bahwa permintaan telah dikirim jika pengiriman berhasil.

### Content Editor Journey

1. Pemilik membuka URL `/admin/`.
2. Pemilik login menggunakan mekanisme autentikasi yang telah dikonfigurasi.
3. Pemilik memilih koleksi konten.
4. Pemilik mengubah teks, gambar, atau informasi yang tersedia.
5. Pemilik menyimpan atau memublikasikan perubahan.
6. Perubahan disimpan ke repository melalui integrasi CMS.
7. Cloudflare Pages menjalankan proses build dan deployment.
8. Pemilik memeriksa hasil perubahan di website publik.

Catatan: autentikasi, alur penyimpanan, dan deployment harus diuji secara nyata. Kemudahan penggunaan tidak boleh hanya diasumsikan berdasarkan keberadaan dashboard.

---

# 3. Architecture Decisions

## 3.1 Approved Architecture

Arsitektur awal yang disepakati:

- **Astro:** framework utama untuk struktur dan rendering website.
- **Decap CMS:** antarmuka pengelolaan konten bagi pengguna non-teknis.
- **GitHub:** repository kode sumber dan konten.
- **Cloudflare Pages:** hosting dan deployment website.
- **Cloudflare Pages Functions:** backend endpoint untuk Get a Quote, jika cocok setelah verifikasi teknis.
- **Email delivery provider:** layanan eksternal untuk meneruskan permintaan penawaran ke email perusahaan.
- **Existing custom domain:** domain milik perusahaan yang sudah tersedia.

Arsitektur ini dipilih untuk menjaga biaya operasional serendah mungkin sambil tetap menyediakan website statis yang profesional dan CMS untuk pengelolaan konten.

## 3.2 Architecture Diagram

    Content Owner
         |
         v
    Decap CMS (/admin/)
         |
         v
    GitHub Repository
    - Astro source code
    - Content files
    - Media assets
    - CMS configuration
         |
         v
    Cloudflare Pages Build & Deploy
         |
         v
    Public Corporate Website
         |
         +------------------------------+
         |                              |
         v                              v
    Product / Company Pages       Get a Quote Form
                                        |
                                        v
                               Pages Function Endpoint
                                        |
                                        v
                                Validation & Anti-spam
                                        |
                                        v
                                Email Delivery Provider
                                        |
                                        v
                                Company Sales Inbox

Diagram ini merupakan rancangan konseptual. Detail integrasi autentikasi CMS, format konten, dan layanan email masih perlu ditentukan.

## 3.3 Why Astro

Astro dipilih sebagai backbone website karena:

1. Cocok untuk website perusahaan dengan banyak halaman informasional.
2. Mendukung pembuatan halaman statis dengan performa yang baik.
3. Memungkinkan komponen reusable untuk header, footer, navigasi, kartu produk, CTA, dan layout halaman.
4. Mendukung metadata SEO dan struktur halaman yang terorganisasi.
5. Tidak mengharuskan seluruh website menggunakan client-side JavaScript.
6. Cocok untuk konten yang berubah sesekali, seperti profil perusahaan, produk, dan proyek.
7. Dapat diintegrasikan dengan Cloudflare Pages dan fungsi server bila dibutuhkan.
8. Memberikan struktur kode yang lebih terjaga dibandingkan membangun website multi-halaman hanya dengan HTML/CSS/JS tanpa framework.

Astro digunakan untuk struktur, tampilan, template, routing, dan proses build. Astro tidak menggantikan kebutuhan CMS.

## 3.4 Why Decap CMS

Decap CMS dipilih untuk menyediakan antarmuka pengelolaan konten tanpa perlu membuat dashboard admin sendiri.

Manfaat yang diharapkan:
- Form editor untuk konten yang sudah ditentukan.
- Pengelolaan teks dan gambar.
- Koleksi produk, artikel, atau proyek sesuai konfigurasi.
- Penyimpanan konten melalui Git backend yang didukung.
- Proses deployment otomatis setelah perubahan masuk ke repository, jika integrasi Git dan Cloudflare Pages dikonfigurasi dengan benar.

Batasan yang diterima:
- Decap CMS bukan page builder visual bebas seperti sejumlah solusi WordPress.
- Jenis konten dan field harus dikonfigurasi oleh developer.
- Perubahan layout atau penambahan tipe konten baru dapat memerlukan pekerjaan teknis.
- Autentikasi dan integrasi backend merupakan bagian penting yang harus diuji.
- Website dapat bergantung pada kualitas konfigurasi dan dokumentasi yang disiapkan tim awal.

## 3.5 Why Not WordPress

WordPress awalnya dipertimbangkan karena kemudahan penggunaan dan ekosistem plugin yang lengkap.

Setelah membandingkan kebutuhan, user menyetujui pendekatan Astro + Decap CMS dengan pertimbangan:

- Website awal berfokus pada profil perusahaan dan produk B2B.
- Pengelolaan konten yang dibutuhkan relatif terstruktur.
- Biaya operasional harus ditekan.
- Pemilik tidak membutuhkan kebebasan page builder penuh pada versi pertama.
- Dashboard CMS dapat disiapkan sesuai jenis konten yang benar-benar digunakan.

Keputusan ini bukan berarti Astro + Decap CMS memiliki seluruh fitur WordPress. Sebaliknya, proyek menerima trade-off berupa fleksibilitas admin yang lebih terbatas demi kontrol teknis dan struktur website yang lebih sederhana.

## 3.6 Why Not Other Hosting Options

### Cloudflare Pages

Dipilih sebagai kandidat utama untuk hosting website statis karena mendukung deployment dari repository dan penggunaan custom domain.

### GitHub Pages

Tidak dipilih sebagai opsi utama hosting komersial. Kebijakan penggunaan dan batasan platform harus diperiksa sebelum dipakai untuk proyek bisnis.

### Vercel Hobby

Tidak dipilih sebagai baseline untuk website komersial karena batasan penggunaan paket Hobby perlu diperhatikan.

### Conventional cPanel Hosting

Belum dipilih karena kebutuhan utama dapat dipenuhi dengan website statis dan deployment berbasis Git. cPanel adalah panel kontrol hosting, bukan layanan hosting itu sendiri.

Perbandingan ini perlu dievaluasi ulang jika kebutuhan teknis, biaya, atau kebijakan layanan berubah.

---

# 4. Website Information Architecture

Struktur halaman berikut merupakan rancangan awal dan perlu divalidasi dengan pemilik bisnis.

## 4.1 Required Pages

### Home

Tujuan:
- Menjelaskan proposisi nilai perusahaan.
- Memperkenalkan produk utama.
- Mengarahkan pengunjung ke katalog produk atau Get a Quote.

Komponen potensial:
- Hero section.
- Company introduction.
- Product categories.
- Key advantages.
- Applications atau industries served.
- Call-to-action.
- Contact summary.

### About Us

Tujuan:
- Memperkenalkan perusahaan.
- Menjelaskan hubungan cabang Indonesia dengan perusahaan induk.
- Membangun kepercayaan calon pelanggan.

Konten perlu diverifikasi oleh perusahaan, termasuk nama legal, hubungan korporasi, alamat, dan klaim sertifikasi.

### Products

Tujuan:
- Menampilkan kategori produk.
- Membantu calon pelanggan menemukan solusi yang sesuai.

Setiap produk dapat memuat:
- Nama produk.
- Slug.
- Ringkasan.
- Deskripsi.
- Gambar utama.
- Galeri tambahan, jika dibutuhkan.
- Spesifikasi teknis.
- Aplikasi atau kegunaan.
- Dokumen teknis atau katalog, jika tersedia.
- CTA untuk meminta penawaran.

### Product Detail

Template dinamis atau template berbasis konten untuk menampilkan detail masing-masing produk.

### Applications / Projects

Opsional untuk versi awal, tetapi dapat membantu menjelaskan aplikasi produk dan use case B2B.

### Contact

Memuat informasi kontak perusahaan yang telah disetujui, seperti email, telepon, alamat, dan informasi lain yang relevan.

### Get a Quote

Halaman atau formulir khusus untuk mengumpulkan permintaan penawaran.

### Privacy Notice

Halaman kebijakan privasi jika formulir mengumpulkan informasi pribadi atau informasi bisnis yang dapat mengidentifikasi kontak.

Kebutuhan hukum dan isi final harus ditinjau sesuai praktik bisnis dan peraturan yang berlaku.

## 4.2 Optional Pages

- News / Insights.
- Downloads / Catalogues.
- FAQ.
- Certifications.
- Partners.
- Bahasa Indonesia dan English.
- Distributor atau partner inquiry.

Penambahan halaman dilakukan berdasarkan kebutuhan bisnis, bukan sekadar untuk memperbanyak jumlah halaman.

---

# 5. Content Management Specification

## 5.1 CMS Admin

Admin panel ditargetkan tersedia di:

    /admin/

URL tersebut merupakan rencana konfigurasi, bukan bukti bahwa CMS telah aktif.

## 5.2 Proposed Collections

### Global Settings

Field:
- Company name.
- Company introduction.
- Logo.
- Contact email.
- Phone number.
- Address.
- Social links, jika digunakan.
- Footer text.
- Default SEO title dan description.

### Pages

Field:
- Page title.
- Slug.
- Hero heading.
- Hero description.
- Main image.
- Page content.
- CTA label.
- CTA destination.
- SEO title.
- SEO description.

Catatan: halaman statis khusus dapat memiliki field yang lebih spesifik daripada satu struktur generik.

### Products

Field:
- Product name.
- Slug.
- Category.
- Short description.
- Full description.
- Main image.
- Additional images.
- Technical specifications.
- Applications.
- Downloads.
- Featured status.
- Sort order.
- SEO title.
- SEO description.

### Projects / Applications

Opsional.

Field:
- Title.
- Slug.
- Summary.
- Description.
- Images.
- Product references.
- Industry or application.
- Publication status.

### Articles

Opsional.

Field:
- Title.
- Slug.
- Author.
- Publication date.
- Summary.
- Featured image.
- Body content.
- SEO metadata.

## 5.3 Editorial Rules

- Field admin harus menggunakan label yang mudah dimengerti.
- Hindari field teknis yang tidak dibutuhkan pemilik.
- Field wajib dan opsional harus ditentukan dengan jelas.
- Gambar harus memiliki panduan ukuran dan format.
- Setiap konten harus memiliki preview yang masuk akal.
- Slug harus aman dan konsisten.
- SEO metadata sebaiknya memiliki default yang layak.
- Jangan menampilkan field yang belum digunakan.
- Gunakan konten terstruktur untuk produk daripada membuat setiap halaman produk secara manual.

## 5.4 Content and Media Storage

Rancangan awal menggunakan repository Git sebagai sumber konten dan file media yang dikelola melalui CMS.

Hal yang harus diperhatikan:
- Ukuran repository dan file media.
- Ukuran gambar.
- Struktur direktori media.
- Risiko konflik ketika beberapa editor melakukan perubahan bersamaan.
- Proses rollback jika perubahan konten bermasalah.
- Backup repository dan prosedur pemulihan.

Jika ukuran media bertambah besar, pertimbangkan layanan penyimpanan gambar terpisah berdasarkan biaya dan kebutuhan aktual.

---

# 6. Get a Quote Specification

## 6.1 Objective

Memberi calon pelanggan cara mengirim permintaan penawaran tanpa harus mengirim email secara manual.

Formulir harus mudah digunakan pada desktop maupun perangkat mobile.

## 6.2 Proposed Fields

Field minimum:
- Name.
- Company name.
- Business email.
- Product or product category.
- Inquiry details.

Field opsional yang dapat dipertimbangkan:
- Phone number.
- Quantity or estimated requirement.
- Country or region.
- Preferred contact method.

Jangan mengumpulkan data yang tidak dibutuhkan untuk memproses permintaan.

## 6.3 Submission Flow

1. Pengunjung mengisi formulir.
2. Browser memeriksa field yang diwajibkan.
3. Formulir mengirim data ke endpoint server.
4. Server memvalidasi format, panjang, dan isi field.
5. Server memeriksa proteksi spam.
6. Server meneruskan data melalui layanan email yang dikonfigurasi.
7. Pengunjung melihat pesan sukses hanya setelah sistem menerima konfirmasi yang sesuai dari layanan pengiriman.
8. Jika gagal, pengunjung mendapat pesan error dan petunjuk untuk mencoba kembali atau menghubungi perusahaan melalui jalur alternatif.

## 6.4 Backend Design

Rancangan awal:

    POST /api/quote

Endpoint dapat diimplementasikan menggunakan Cloudflare Pages Functions, jika runtime dan integrasi email yang dipilih sesuai.

Tanggung jawab endpoint:
- Memeriksa metode HTTP.
- Memvalidasi payload.
- Membatasi ukuran request.
- Membersihkan atau menormalkan input.
- Menjalankan proteksi spam.
- Memanggil layanan email.
- Mengembalikan respons sukses atau gagal yang tepat.
- Tidak mengungkap secret atau detail internal kepada pengunjung.

## 6.5 Email Delivery

Cloudflare Pages tidak boleh diasumsikan sebagai inbox atau layanan pengiriman email lengkap.

Proyek harus memilih dan menguji provider email yang sesuai.

Hal yang harus diverifikasi:
- Paket gratis dan batas penggunaan.
- Persyaratan akun.
- Verifikasi domain pengirim.
- SPF, DKIM, dan DMARC bila disyaratkan.
- Batas pengiriman.
- API dan kompatibilitas dengan Pages Functions.
- Pengelolaan secret.
- Kebijakan privasi dan retensi data.

Alamat email tujuan harus disediakan oleh perusahaan; jangan menanamkan alamat contoh ke konfigurasi produksi.

## 6.6 Anti-Spam and Security

Proteksi yang direncanakan:
- Server-side validation.
- Batas panjang field.
- Validasi format email.
- Rate limiting atau mekanisme mitigasi spam yang sesuai.
- Turnstile atau mekanisme challenge lain jika dibutuhkan dan kompatibel.
- Penanganan error yang aman.
- Proteksi terhadap pengiriman berulang.
- Tidak mengandalkan validasi browser saja.

Penggunaan layanan anti-spam dan batas gratisnya harus diverifikasi sebelum keputusan final.

## 6.7 Database Decision

Database tidak diperlukan untuk versi awal apabila:
- Permintaan cukup diteruskan melalui email.
- Tidak dibutuhkan dashboard internal untuk melacak inquiry.
- Perusahaan dapat menangani inquiry melalui inbox yang tersedia.

Database seperti Cloudflare D1 atau penyimpanan lain dapat dipertimbangkan di kemudian hari jika diperlukan untuk pencatatan, pelacakan status, atau integrasi CRM.

Email delivery dan penyimpanan data adalah dua fungsi yang berbeda. Mengirim email tidak otomatis berarti inquiry tersimpan secara terstruktur.

---

# 7. SEO, Performance, and Accessibility

## 7.1 SEO Requirements

- Setiap halaman memiliki title yang sesuai.
- Setiap halaman utama memiliki meta description.
- URL bersih dan konsisten.
- Canonical URL jika diperlukan.
- Open Graph metadata.
- Sitemap XML.
- Robots.txt.
- Struktur heading yang logis.
- Alt text untuk gambar informatif.
- Internal linking yang jelas.
- Structured data bila relevan dan dapat dipertanggungjawabkan.
- Redirect yang tepat jika slug berubah.
- Tidak mengindeks halaman admin atau endpoint internal.

## 7.2 Performance Requirements

- Utamakan HTML statis.
- Gunakan gambar dengan ukuran yang sesuai.
- Kompres gambar.
- Hindari JavaScript client-side yang tidak dibutuhkan.
- Gunakan font secara efisien.
- Minimalkan dependency.
- Hindari memasukkan library besar untuk kebutuhan sederhana.
- Periksa layout pada mobile dan desktop.

## 7.3 Accessibility Requirements

- Navigasi dapat digunakan dengan keyboard.
- Kontras teks memadai.
- Formulir memiliki label yang jelas.
- Status sukses dan error dapat dipahami.
- Gambar informatif memiliki alt text.
- Struktur heading teratur.
- Elemen interaktif memiliki fokus yang terlihat.
- Jangan mengandalkan warna saja untuk menyampaikan informasi.

---

# 8. Design Direction

## 8.1 Brand Positioning

Website harus terasa:
- Profesional.
- B2B-oriented.
- Industrial dan teknis.
- Kredibel.
- Bersih dan mudah dipindai.
- Konsisten dengan identitas perusahaan induk tanpa mengasumsikan bahwa asetnya bebas digunakan.

## 8.2 Visual Direction

Arah visual awal:
- Layout rapi dan terstruktur.
- Tipografi yang mudah dibaca.
- Hierarki konten yang jelas.
- Foto produk yang akurat.
- Spesifikasi teknis dalam format yang mudah dipahami.
- CTA Get a Quote yang mudah ditemukan.
- Navigasi sederhana.
- Responsif untuk perangkat mobile.

Warna, logo, font, gambar, dan identitas visual final harus mengikuti brand guideline yang disetujui perusahaan.

## 8.3 Content Quality

- Hindari lorem ipsum pada produksi.
- Jangan mengarang spesifikasi teknis.
- Jangan membuat klaim sertifikasi tanpa bukti.
- Pastikan hubungan antara perusahaan Indonesia dan perusahaan induk dijelaskan dengan akurat.
- Pastikan terjemahan istilah teknis konsisten.
- Verifikasi seluruh informasi kontak sebelum peluncuran.

---

# 9. Development Workflow

## 9.1 Repository Strategy

GitHub digunakan sebagai repository kode dan konten.

Struktur direktori awal yang disarankan:

    project-root/
    ├── public/
    │   ├── images/
    │   ├── documents/
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   ├── layouts/
    │   ├── pages/
    │   ├── content/
    │   ├── styles/
    │   └── utils/
    ├── public/admin/
    │   ├── index.html
    │   └── config.yml
    ├── functions/
    │   └── api/
    │       └── quote.js
    ├── package.json
    ├── astro.config.mjs
    ├── tsconfig.json
    └── README.md

Catatan:
- Struktur di atas merupakan ilustrasi awal, bukan struktur wajib.
- Konfigurasi Astro dan Decap CMS harus disesuaikan dengan lokasi konten yang dipilih.
- Untuk koleksi konten Astro, tetapkan content collections atau content loader yang sesuai dengan versi Astro yang digunakan.
- Struktur fungsi API harus mengikuti konvensi Cloudflare Pages Functions.
- Jangan membuat dua direktori `public` bersarang secara tidak sengaja. Pada implementasi aktual, konfigurasi admin sebaiknya berada pada lokasi publik yang menghasilkan URL `/admin/`.

## 9.2 Development Environments

Development dilakukan secara lokal sebelum deployment.

Workflow:
1. Clone repository.
2. Install dependency.
3. Jalankan development server.
4. Implementasikan layout dan halaman.
5. Uji rendering dan navigasi.
6. Commit perubahan.
7. Push ke branch yang sesuai.
8. Periksa hasil build dan deployment.
9. Verifikasi hasil pada URL publik.

Perintah aktual harus mengikuti package manager dan skrip yang didefinisikan pada repository.

## 9.3 Git-Based Deployment

Cloudflare Pages dihubungkan dengan repository Git.

Alur normal:
1. Developer melakukan perubahan.
2. Perubahan masuk ke branch yang dikonfigurasi.
3. Cloudflare Pages menjalankan build.
4. Build yang berhasil dipublikasikan.
5. Domain menampilkan versi terbaru.

Perubahan konten melalui Decap CMS juga harus melewati alur Git dan deployment yang benar.

Sebelum produksi, uji apakah perubahan CMS menghasilkan commit dan deployment sebagaimana yang diharapkan.

## 9.4 Environment Variables and Secrets

Rahasia seperti API key email tidak boleh disimpan di:
- Kode frontend.
- File konten publik.
- Repository publik.
- Konfigurasi yang dikirim ke browser.

Gunakan mekanisme environment variables atau secret management yang didukung platform deployment.

Dokumentasikan nama variabel yang diperlukan tanpa memasukkan nilai secret ke dokumentasi.

---

# 10. Authentication and Access Control

Autentikasi Decap CMS adalah dependency penting yang belum diputuskan secara final.

Sebelum peluncuran, tentukan:
- Backend Git yang digunakan.
- Metode login.
- Penyedia autentikasi yang kompatibel.
- Kebutuhan OAuth atau layanan autentikasi tambahan.
- Batasan paket dan biaya.
- Prosedur pemulihan akun.
- Cara mencabut akses mantan staf.
- Peran editor dan administrator jika didukung oleh implementasi.

Jangan menganggap CMS aman hanya karena URL admin tidak dipublikasikan.

Persyaratan minimum:
- Hanya pengguna yang diotorisasi dapat mengubah konten.
- Secret autentikasi tidak terekspos.
- Prosedur pemulihan akun tersedia.
- Akses diuji dari browser dan perangkat berbeda.
- Pengaturan produksi tidak bergantung pada kredensial developer pribadi yang tidak dapat dipindahkan ke pemilik.

Jika mekanisme autentikasi ternyata memerlukan layanan berbayar atau konfigurasi yang terlalu kompleks, evaluasi ulang sebelum membangun seluruh koleksi CMS.

---

# 11. Cost Strategy

## 11.1 Guiding Principle

Prioritasnya bukan sekadar memilih layanan dengan harga nol, tetapi meminimalkan total biaya kepemilikan.

Komponen biaya yang harus dipertimbangkan:
- Domain, yang sudah dimiliki perusahaan.
- Hosting.
- Build dan deployment.
- Email delivery.
- Autentikasi CMS.
- Anti-spam.
- Penyimpanan media.
- Dependency atau layanan pihak ketiga.
- Waktu setup awal.
- Maintenance.
- Pengembangan fitur tambahan.

## 11.2 Cost Controls

- Gunakan static rendering jika sesuai.
- Hindari database sampai benar-benar dibutuhkan.
- Gunakan dependency sesedikit mungkin.
- Hindari plugin atau layanan premium tanpa alasan yang jelas.
- Gunakan layanan gratis hanya setelah memeriksa syarat dan batasannya.
- Tetapkan alert atau mekanisme pemantauan biaya bila layanan mendukungnya.
- Dokumentasikan layanan yang digunakan dan siapa pemilik akun.
- Jangan mengandalkan akun pribadi staf sebagai satu-satunya pemegang akses produksi.

## 11.3 Cost Validation

Tidak ada asumsi bahwa semua komponen pasti gratis.

Sebelum produksi, verifikasi:
- Ketentuan paket Cloudflare Pages yang berlaku.
- Batas build, request, dan fungsi yang relevan.
- Ketentuan penggunaan custom domain.
- Biaya atau batas autentikasi Decap CMS.
- Biaya dan kuota provider email.
- Biaya anti-spam jika ada.
- Batas penggunaan storage dan layanan tambahan.

Simpan hasil verifikasi dalam catatan keputusan teknis beserta tanggal pengecekan.

---

# 12. Implementation Phases

## Phase 0 — Requirement Validation

Tasks:
- Konfirmasi nama perusahaan yang ditampilkan.
- Konfirmasi target pasar dan bahasa website.
- Tentukan halaman wajib.
- Minta logo, brand guideline, foto produk, dan katalog.
- Konfirmasi informasi kontak.
- Konfirmasi alamat email penerima inquiry.
- Konfirmasi siapa yang mengelola konten.
- Konfirmasi siapa pemilik akun GitHub, Cloudflare, dan autentikasi.
- Verifikasi layanan gratis dan batasannya.

Deliverable:
- Daftar halaman final.
- Daftar konten yang dibutuhkan.
- Daftar akun dan pemilik akses.
- Daftar biaya dan batasan layanan.

## Phase 1 — Infrastructure Setup

Tasks:
- Buat atau siapkan repository GitHub.
- Siapkan proyek Astro.
- Konfigurasi build.
- Hubungkan repository ke Cloudflare Pages.
- Konfigurasi custom domain.
- Aktifkan HTTPS.
- Siapkan preview deployment jika tersedia.
- Dokumentasikan cara rollback.

Deliverable:
- Website Astro minimal dapat diakses melalui deployment.
- Build dan deployment berjalan otomatis.

## Phase 2 — Design and Content Architecture

Tasks:
- Tentukan design system.
- Buat layout utama.
- Buat header dan footer.
- Buat navigasi.
- Buat halaman Home, About, Products, Contact, dan Get a Quote.
- Siapkan template detail produk.
- Siapkan responsive behavior.
- Tambahkan metadata SEO.

Deliverable:
- Struktur website yang lengkap secara visual.
- Konten contoh yang telah ditandai sebagai konten draft.

## Phase 3 — Decap CMS

Tasks:
- Tambahkan admin panel.
- Tentukan Git backend.
- Selesaikan mekanisme autentikasi.
- Buat konfigurasi koleksi.
- Hubungkan field CMS dengan sumber konten Astro.
- Tentukan direktori media.
- Uji create, edit, preview, dan publish.
- Uji commit dan deployment setelah perubahan.
- Siapkan panduan pengguna.

Deliverable:
- Pemilik dapat mengedit konten yang disepakati tanpa mengedit kode.

## Phase 4 — Get a Quote Backend

Tasks:
- Implementasikan endpoint.
- Tambahkan validasi server-side.
- Konfigurasikan provider email.
- Konfigurasikan domain pengirim jika diperlukan.
- Tambahkan anti-spam.
- Tangani kondisi sukses dan gagal.
- Hindari pencatatan data sensitif yang tidak diperlukan.
- Uji email delivery dan kemungkinan duplikasi.

Deliverable:
- Formulir permintaan penawaran yang dapat digunakan dari website publik.

## Phase 5 — Quality Assurance

Tasks:
- Uji desktop dan mobile.
- Uji navigasi.
- Uji semua link.
- Uji form dan validasi.
- Uji email delivery.
- Uji login CMS.
- Uji edit teks.
- Uji upload gambar.
- Uji penambahan produk.
- Uji deployment setelah perubahan konten.
- Uji metadata dan sitemap.
- Uji halaman error.
- Uji aksesibilitas dasar.
- Periksa konsol browser dan build logs.

Deliverable:
- Checklist QA yang selesai dan daftar bug yang telah ditangani.

## Phase 6 — Handover and Launch

Tasks:
- Verifikasi konten final.
- Verifikasi domain dan HTTPS.
- Verifikasi akses akun pemilik.
- Berikan panduan CMS.
- Berikan panduan pemulihan akses.
- Dokumentasikan proses perubahan website.
- Dokumentasikan provider email dan secret management.
- Dokumentasikan prosedur backup dan rollback.
- Uji alur kerja pemilik secara langsung.

Deliverable:
- Website siap digunakan.
- Pemilik dapat melakukan tugas pengelolaan konten dasar secara mandiri.
- Dokumentasi teknis dan operasional tersedia.

---

# 13. Acceptance Criteria

Website dianggap memenuhi versi pertama apabila kriteria berikut tercapai.

## 13.1 Public Website

- [ ] Domain perusahaan dapat diakses.
- [ ] HTTPS aktif.
- [ ] Navigasi utama bekerja.
- [ ] Halaman utama yang disepakati tersedia.
- [ ] Layout responsif pada mobile dan desktop.
- [ ] Gambar produk dapat dimuat dengan benar.
- [ ] Informasi kontak benar.
- [ ] CTA Get a Quote mudah ditemukan.
- [ ] Metadata SEO dasar tersedia.
- [ ] Tidak ada lorem ipsum pada konten produksi.
- [ ] Tidak ada klaim produk atau perusahaan yang belum diverifikasi.

## 13.2 CMS

- [ ] Pemilik dapat login.
- [ ] Pemilik dapat mengubah teks.
- [ ] Pemilik dapat mengganti gambar.
- [ ] Pemilik dapat menambah produk jika koleksi produk sudah dikonfigurasi.
- [ ] Pemilik dapat menyimpan atau memublikasikan perubahan.
- [ ] Perubahan masuk ke repository.
- [ ] Perubahan dipublikasikan melalui proses deployment yang benar.
- [ ] Akses CMS tidak terbuka untuk pengguna yang tidak berwenang.
- [ ] Panduan pengelolaan tersedia.

## 13.3 Get a Quote

- [ ] Form dapat dikirim pada desktop dan mobile.
- [ ] Field wajib divalidasi.
- [ ] Input yang tidak valid ditolak oleh server.
- [ ] Proteksi spam aktif sesuai desain yang dipilih.
- [ ] Permintaan berhasil diteruskan ke inbox perusahaan.
- [ ] Pesan sukses hanya ditampilkan pada kondisi yang benar.
- [ ] Kondisi kegagalan memiliki pesan yang jelas.
- [ ] Secret tidak terekspos ke browser.
- [ ] Informasi privasi yang relevan tersedia.

## 13.4 Operations

- [ ] Pemilik perusahaan memiliki akses ke akun penting.
- [ ] Tidak ada satu akun pribadi staf sebagai satu-satunya akses produksi.
- [ ] Prosedur backup dan rollback terdokumentasi.
- [ ] Dependency dapat diperbarui secara terencana.
- [ ] Penggunaan layanan pihak ketiga terdokumentasi.
- [ ] Biaya dan batasan paket telah diverifikasi.

---

# 14. Risks and Mitigations

## Risk 1 — CMS Authentication Complexity

Risiko:
Decap CMS memerlukan backend dan autentikasi yang sesuai. Bagian ini dapat lebih kompleks daripada pembuatan website itu sendiri.

Mitigasi:
- Validasi autentikasi pada tahap awal.
- Uji login dan penyimpanan konten sebelum membangun semua halaman.
- Jangan menunda keputusan autentikasi hingga menjelang peluncuran.
- Siapkan opsi alternatif jika integrasi terlalu mahal atau sulit dipelihara.

## Risk 2 — Owner Still Depends on Developer

Risiko:
Pemilik mungkin bisa mengubah teks tetapi tetap tidak bisa melakukan tugas yang mereka anggap penting.

Mitigasi:
- Identifikasi tugas pengelolaan aktual.
- Bangun koleksi CMS berdasarkan tugas tersebut.
- Lakukan uji pengguna dengan pemilik.
- Dokumentasikan batasan perubahan yang memerlukan developer.

## Risk 3 — Third-Party Free-Tier Changes

Risiko:
Kuota atau syarat layanan gratis dapat berubah.

Mitigasi:
- Verifikasi ketentuan terkini.
- Hindari ketergantungan yang tidak perlu.
- Dokumentasikan jalur migrasi.
- Pantau penggunaan.

## Risk 4 — Email Delivery Failure

Risiko:
Form dapat terkirim dari browser tetapi gagal diteruskan ke email perusahaan.

Mitigasi:
- Gunakan provider yang sesuai.
- Verifikasi konfigurasi domain pengirim.
- Uji pengiriman dan penanganan error.
- Pertimbangkan pencatatan yang aman jika kebutuhan bisnis meningkat.
- Sediakan kontak alternatif.

## Risk 5 — Content and Image Growth

Risiko:
Media dapat memperbesar repository dan memperlambat workflow.

Mitigasi:
- Batasi ukuran gambar.
- Kompres gambar sebelum upload atau pada pipeline.
- Tentukan struktur media.
- Evaluasi storage terpisah jika volume bertambah.

## Risk 6 — Technical Knowledge Concentration

Risiko:
Hanya staf pembuat awal yang memahami sistem.

Mitigasi:
- Dokumentasikan setup dan deployment.
- Gunakan struktur kode yang konvensional.
- Simpan akses pada akun perusahaan.
- Siapkan panduan troubleshooting.
- Hindari integrasi khusus yang tidak memberi nilai bisnis yang jelas.

---

# 15. Open Questions and Decisions Pending

Pertanyaan berikut harus diselesaikan sebelum atau selama implementasi.

## Business

- [ ] Apa nama resmi perusahaan yang akan ditampilkan?
- [ ] Apa hubungan legal dan operasional cabang Indonesia dengan perusahaan induk?
- [ ] Apakah website hanya menggunakan Bahasa Indonesia atau juga Bahasa Inggris?
- [ ] Apakah katalog produk sudah tersedia dalam format digital?
- [ ] Apakah spesifikasi produk boleh diterjemahkan atau perlu persetujuan kantor pusat?
- [ ] Apa email resmi penerima permintaan penawaran?
- [ ] Apakah inquiry perlu diteruskan ke beberapa penerima?
- [ ] Siapa yang bertanggung jawab menjawab inquiry?

## Design and Content

- [ ] Apakah brand guideline tersedia?
- [ ] Apakah logo dan foto produk telah disetujui untuk digunakan?
- [ ] Apakah halaman Applications / Projects diperlukan pada versi pertama?
- [ ] Apakah News / Insights diperlukan pada versi pertama?
- [ ] Apakah file katalog dapat diunduh?

## Technical

- [ ] Bagaimana autentikasi Decap CMS akan diimplementasikan?
- [ ] Apakah repository bersifat privat?
- [ ] Siapa yang memiliki repository dan akun Cloudflare?
- [ ] Apakah konten Astro menggunakan content collections atau pendekatan lain?
- [ ] Bagaimana preview konten sebelum publikasi ditangani?
- [ ] Provider email mana yang akan digunakan?
- [ ] Apakah perlu penyimpanan inquiry di luar email?
- [ ] Apakah Turnstile atau mekanisme anti-spam lain sesuai?
- [ ] Bagaimana backup dan rollback dilakukan?
- [ ] Bagaimana deployment preview dan production dipisahkan?

## Cost and Maintenance

- [ ] Apa batas penggunaan paket Cloudflare yang berlaku?
- [ ] Apakah autentikasi CMS menimbulkan biaya?
- [ ] Apakah provider email dapat memenuhi kebutuhan pada paket gratis?
- [ ] Siapa yang memelihara dependency dan memperbaiki bug?
- [ ] Bagaimana biaya dipantau jika penggunaan meningkat?

---

# 16. Decision Log

| ID | Decision | Status | Rationale |
|---|---|---|---|
| D-001 | Menggunakan Astro sebagai backbone website | Approved | Struktur multi-halaman, performa, komponen reusable, dan static rendering |
| D-002 | Menggunakan Decap CMS untuk pengelolaan konten | Approved | Dashboard terstruktur bagi pengguna non-teknis tanpa membuat CMS sendiri |
| D-003 | Menggunakan GitHub sebagai repository kode dan konten | Planned / confirm account | Mendukung version control dan workflow CMS berbasis Git |
| D-004 | Menggunakan Cloudflare Pages sebagai hosting utama | Selected / verify current terms | Hosting statis dan integrasi deployment |
| D-005 | Menggunakan Pages Functions untuk Get a Quote backend | Proposed | Endpoint server untuk validasi dan integrasi email |
| D-006 | Tidak menggunakan database pada versi awal | Approved in principle | Email cukup untuk workflow inquiry awal jika tidak dibutuhkan tracking terstruktur |
| D-007 | Menggunakan layanan email eksternal | Required / provider pending | Website membutuhkan jalur pengiriman inquiry |
| D-008 | Mengutamakan biaya operasional rendah | Approved | Bisnis masih dalam tahap pengujian pasar |
| D-009 | Mengutamakan pengelolaan konten mandiri oleh pemilik | Approved | Pemilik tidak harus memahami kode atau Git |
| D-010 | Tidak menjadikan WordPress sebagai arsitektur utama | Approved | User menyetujui Astro + Decap CMS dengan menerima batasan fleksibilitas CMS |
| D-011 | Menyediakan dashboard admin di `/admin/` | Planned | Jalur standar yang mudah diingat untuk CMS |
| D-012 | Menambahkan multi-bahasa | Pending | Harus divalidasi berdasarkan kebutuhan pasar dan kemampuan konten |

---

# 17. Definition of Done

Versi pertama dinyatakan selesai ketika:

1. Website perusahaan tersedia melalui domain resmi.
2. Halaman dan konten utama telah diverifikasi perusahaan.
3. CMS berjalan dan pemilik dapat mengelola konten yang disepakati.
4. Autentikasi CMS telah diuji.
5. Get a Quote mengirim inquiry ke email yang benar.
6. Validasi dan mitigasi spam diterapkan.
7. Website lolos pengujian desktop dan mobile.
8. SEO dasar dan aksesibilitas dasar telah diperiksa.
9. Biaya dan batasan layanan pihak ketiga telah diverifikasi.
10. Dokumentasi teknis dan panduan pemilik tersedia.
11. Akses produksi berada di bawah kendali perusahaan.
12. Prosedur backup, rollback, dan pemeliharaan telah didokumentasikan.

---

# 18. Final Project Principle

Tujuan utama proyek bukan membuat arsitektur paling canggih, tetapi membuat website perusahaan B2B yang profesional, ekonomis, aman secara memadai, dan dapat dikelola oleh pemilik non-teknis.

Astro bertanggung jawab atas struktur dan rendering website. Decap CMS menyediakan antarmuka pengelolaan konten. GitHub menjadi sumber kode dan konten. Cloudflare Pages menyediakan hosting dan deployment. Pages Functions dan provider email menangani alur Get a Quote jika konfigurasi tersebut lolos validasi.

Semua keputusan implementasi harus mempertimbangkan:
- Kebutuhan bisnis nyata.
- Pengalaman pemilik website.
- Total biaya kepemilikan.
- Kompleksitas pemeliharaan.
- Keamanan dan kepemilikan akses.
- Kemampuan untuk berpindah atau mengembangkan sistem di masa depan.

**Prinsip final:** jangan menambahkan kompleksitas hanya karena teknologi memungkinkan; setiap komponen harus memiliki alasan bisnis dan operasional yang jelas.
