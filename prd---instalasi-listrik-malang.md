# Product Requirements Document (PRD)

**Nama Produk:** Website Profil & Landing Page Jasa Pemborong Listrik — **Instalasi Listrik Malang**\
**Versi:** 1.1\
**Status:** Siap Pengembangan (*Ready for Vibe Coding*)\
**Target Platform:** Web (Responsive — *Mobile-First* untuk trafik iklan)\
**Tujuan Utama:** Menghasilkan *leads* (calon klien) berkualitas dari iklan digital (Google Ads / Meta Ads) dan mengarahkan mereka langsung ke percakapan WhatsApp.

---

## 1. Ringkasan Eksekutif & Konteks Bisnis

* **Nama Merek:** Instalasi Listrik Malang
* **Skala Operasional:** Pemborong Perorangan (*Independent Electrical Contractor*)
* **Area Layanan:** Seluruh Malang Raya (Kota Malang, Kabupaten Malang, dan Kota Batu)
* **Target Pengguna (Audiens):**
  * Pemilik rumah tinggal / kos-kosan yang sedang membangun atau renovasi.
  * Pemilik ruko, kafe, kantor, dan *tenant* komersial.
  * Kontraktor sipil/bangunan yang mencari sub-kontraktor spesialis kelistrikan.
* **Metrik Keberhasilan (KPI):**
  * *Conversion Rate* klik tombol WhatsApp dari pengunjung *landing page*.
  * Kecepatan muat halaman (*Page Load Speed* < 2 detik di jaringan seluler) untuk menekan biaya iklan dan menjaga skor kualitas iklan.

---

## 2. Proposisi Nilai & Keunggulan Utama (*Unique Selling Points*)

Elemen ini wajib ditonjolkan di bagian atas halaman untuk membangun kepercayaan instan meski berstatus pemborong perorangan:

1. **Rekam Jejak Teruji (±10 Tahun):** Berpengalaman menangani instalasi skala residensial hingga proyek besar seperti perumahan **Citraland** dan **tenant dalam mall**.
2. **Garansi Pengerjaan 30 Hari:** Jaminan keamanan dan perbaikan pasca-instalasi.
3. **Skema Kerja Fleksibel & Transparan:** Melayani **Borongan Penuh** (Jasa + Material) maupun **Borongan Jasa Saja**, disertai edukasi terbuka di awal mengenai standar dan risiko kualitas material.
4. **Konsultasi & Survei Area Malang Raya:** Memudahkan calon klien berdiskusi sebelum pekerjaan dimulai.

---

## 3. Struktur Halaman & Spesifikasi Fungsional (*Single-Page Architecture*)

Website dirancang sebagai **1 Halaman Utama (*Single-Page Landing Page*)** agar pengunjung dari iklan langsung mendapatkan seluruh informasi tanpa bingung berpindah menu.

### Section 1: Sticky Navbar (Header)

* **Kiri:** Logo teks/ikon sederhana **Instalasi Listrik Malang** (dengan sub-teks kecil: *Layanan Malang Raya*).
* **Tengah (Desktop):** Tautan *anchor* halus (`#layanan`, `#keunggulan`, `#portofolio`, `#cara-kerja`, `#lokasi`).
* **Kanan:** Tombol CTA utama kontras tinggi: **"Konsultasi WhatsApp"** (ikon WhatsApp).

### Section 2: Hero Section (*Above the Fold*)

* **Headline (H1):** *Jasa Pemborong & Instalasi Listrik Profesional di Malang Raya*
* **Sub-headline:** *Berpengalaman hampir 10 tahun menangani instalasi bangunan baru, renovasi kelistrikan, hingga grounding. Rapi, aman, fleksibel borongan jasa atau penuh, dan bergaransi 30 hari.*
* **Primary CTA:** Tombol besar **"Hubungi via WhatsApp"** (mengarah langsung ke `https://wa.me/628...` tanpa *prefilled text* yang kaku agar pengguna bebas menentukan konteks percakapan).
* **Secondary CTA:** Tombol outline **"Lihat Portofolio Proyek"** (scroll ke `#portofolio`).
* **Trust Badges (Baris Ikon di Bawah CTA):**
  * `Pengalaman ±10 Tahun`
  * `Eks Proyek Citraland & Tenant Mall`
  * `Garansi Kerja 30 Hari`
  * `Area Malang Raya`
* **Visual Kanan:** Foto asli dokumentasi terbaik perakitan panel/instalasi kabel yang rapi.

### Section 3: Layanan Unggulan (`#layanan`)

Layout 3 kolom (*Grid Cards*) dengan ikon teknis dan deskripsi ringkas:

1. **Instalasi Listrik Bangunan Baru**
   * Pemasangan jalur kelistrikan dari nol untuk rumah tinggal, kos, ruko, kafe, hingga *tenant* komersial sesuai standar keamanan.
2. **Renovasi & Perbaikan Listrik**
   * Peremajaan kabel lama, penataan ulang jalur & panel MCB, penambahan titik lampu/stopkontak, serta penanganan gangguan/korsleting.
3. **Instalasi Grounding (Pentanahan)**
   * Pemasangan sistem *grounding* untuk melindungi perangkat elektronik sensitif dan mencegah risiko sengatan arus bocor.

* *Catatan di tiap kartu:* Tautan teks kecil *"Tanya Layanan Ini →"* yang membuka WhatsApp.

### Section 4: Mengapa Memilih Kami & Transparansi Kerja (`#keunggulan`)

Dibagi menjadi 2 blok informasi yang membangun rasa aman:

* **4 Pilar Kepercayaan:**
  * **Berpengalaman di Proyek Besar:** Terbiasa dengan standar kerja ketat di kawasan perumahan elit (seperti Citraland) dan ruang komersial (mall).
  * **Garansi Pengerjaan 30 Hari:** Komitmen tanggung jawab penuh setelah serah terima pekerjaan.
  * **Konsultasi Area Malang Raya:** Siap berdiskusi dan meninjau kebutuhan di Kota Malang, Kab. Malang, dan Kota Batu.
  * **Pengerjaan Rapi & Terukur:** Jalur kabel tertata rapi sehingga mudah untuk perawatan jangka panjang.
* **Callout Box — Transparansi Sistem Borongan:**
  * Menjelaskan bahwa klien bebas memilih **Borongan Penuh (Jasa + Material)** atau **Borongan Jasa Saja**.
  * Menekankan bahwa jika klien menyediakan material sendiri, akan diberikan penjelasan jujur di awal mengenai kelayakan dan potensi risiko teknis jika spesifikasi bahan kurang sesuai standar.

### Section 5: Portofolio Dokumentasi Lapangan (`#portofolio`)

* **Layout:** Galeri *Grid* 2x3 atau 3x2 (dengan fitur *Lightbox* / modal klik untuk memperbesar foto di HP maupun desktop).
* **Konten:** Foto asli dokumentasi pekerjaan (kerapian kabel dalam plafon, perakitan box MCB/panel, penanaman pipa/konduit, instalasi *grounding*).
* **Caption Singkat per Foto:** Jenis pekerjaan + Lokasi umum (contoh: *"Instalasi Panel & Jalur Utama — Perumahan Area Malang"*).

### Section 6: Alur Kerja Sederhana (`#cara-kerja`)

4 langkah horizontal (atau vertikal di mobile):

1. **Hubungi via WhatsApp:** Ceritakan kebutuhan proyek atau kendala listrik Anda.
2. **Konsultasi & Survei Lokasi:** Diskusi teknis, estimasi titik, dan penentuan skema borongan di area Malang Raya.
3. **Pengerjaan Profesional:** Eksekusi instalasi rapi sesuai kesepakatan jadwal.
4. **Serah Terima & Garansi 30 Hari:** Pengecekan fungsi menyeluruh dan perlindungan garansi kerja.

### Section 7: Lokasi Google Maps & Footer CTA (`#lokasi`)

* **Closing Banner:** *"Butuh Konsultasi Instalasi atau Perbaikan Listrik di Malang Raya? Diskusikan Langsung Kebutuhan Anda Sekarang."* + Tombol WhatsApp Besar.
* **Embed Google Maps:** Menampilkan pin lokasi usaha **Instalasi Listrik Malang** yang sudah terdaftar untuk memperkuat kepercayaan lokal (*Local SEO*).
* **Floating WhatsApp Button:** Tombol melayang di pojok kanan bawah layar (selalu terlihat saat user melakukan *scroll*).

---

## 4. Panduan Referensi UI & Design System

Gunakan gaya **Industrial Clean & Trustworthy** (bersih, tegas, mudah dibaca oleh semua usia). Hindari desain yang terlalu gelap (*dark mode neon*) atau terlalu ramai.

### A. Palet Warna (*Color Palette*)

* **Background Utama:** `#FFFFFF` (Putih Bersih) & `#F8FAFC` (*Slate-50* untuk selang-seling antar section).
* **Primary Brand Color (Biru Navy Teknik):** `#0F172A` (*Slate-900*) atau `#1E3A8A` (*Blue-900*).
* **Accent Color (Kuning/Amber Kelistrikan):** `#F59E0B` (*Amber-500*) — digunakan secukupnya untuk garis aksen, ikon, atau *highlight* badge.
* **Conversion CTA Color (Hijau WhatsApp):** `#16A34A` (*Green-600*, hover `#15803D`) — khusus untuk tombol aksi utama menuju WhatsApp.
* **Teks Utama:** `#1E293B` (*Slate-800*) & Teks Sekunder `#475569` (*Slate-600*).

### B. Tipografi (*Typography*)

* **Heading:** `Plus Jakarta Sans` atau `Inter` (Bold/ExtraBold, *tracking* rapat `-0.02em`).
* **Body Text:** `Inter` (Regular/Medium, ukuran minimal `16px` di mobile).

### C. Gaya Komponen

* **Referensi Visual:** *"Modern local trade service landing page, inspired by Stripe's clean grid layout combined with Bosch/Schneider Electric industrial clarity."*
* **Kartu Layanan:** Border tipis `1px solid #E2E8F0`, sudut `rounded-xl`, bayangan halus saat di-*hover*, ikon dari **Lucide Icons** (`Zap`, `Wrench`, `ShieldCheck`, `MapPin`, `CheckCircle2`, `PhoneCall`).
* **Optimasi Foto Dokumentasi:** Seragamkan rasio aspek galeri (`aspect-[4/3] object-cover rounded-lg`) dengan bingkai bersih.

---

## 5. Arsitektur Animasi & Smooth Scroll (Motion Spec)

Pembagian peran antar *library* agar tidak saling bentrok dan tetap ringan di perangkat seluler:

* **Lenis (`lenis`):** Mengatur *smooth scrolling* di seluruh halaman dan wajib disinkronkan dengan `ScrollTrigger` agar animasi berbasis scroll tetap presisi.
* **GSAP + ScrollTrigger (`gsap`, `@gsap/react`):** Menangani animasi berbasis posisi *scroll* (*scroll-driven animations*):
  * **Hero Entrance:** Animasi teks headline, sub-headline, dan foto utama masuk secara bertahap (*stagger*) saat halaman dimuat.
  * **Alur Kerja (`#cara-kerja`):** Efek garis penghubung (*progress line*) yang tergambar otomatis mengikuti gerakan *scroll* dari Langkah 1 sampai Langkah 4.
  * **Parallax Halus:** Efek kedalaman halus pada foto instalasi listrik di Hero/Portofolio saat halaman digulir.
  * **Reveal Section:** Elemen *grid* layanan dan kartu keunggulan muncul perlahan dari bawah (`y: 30 -> 0`, `opacity: 0 -> 1`).
* **Motion (`motion` / `framer-motion`):** Menangani **interaksi mikro (UI states)**:
  * **Lightbox Galeri Portofolio (`#portofolio`):** Transisi buka/tutup modal foto menggunakan `AnimatePresence`.
  * **Hover Kartu Layanan (`#layanan`):** Efek terangkat halus (*subtle lift*) dan perubahan warna border saat kursor diarahkan.
  * **Tombol Floating WhatsApp:** Animasi *spring* saat tombol muncul setelah user melewati *Hero Section* dan efek *tap feedback* di layar HP.
  * **Navbar Sticky:** Transisi *background blur* dan bayangan saat halaman mulai di-*scroll*.

### Standar Performa & Aksesibilitas Animasi

* Animasikan properti *GPU-accelerated* (`transform` dan `opacity`) saja—hindari animasi pada `width`, `height`, atau `margin`.
* Patuhi preferensi pengguna (`prefers-reduced-motion`) menggunakan `<MotionConfig reducedMotion="user">` dan `gsap.matchMedia()`.
* Atur sensitivitas Lenis agar tetap responsif di layar sentuh (*touch device*).
* Gunakan `useGSAP()` pada komponen React/Next.js agar seluruh instance animasi bersih dari *memory leak*.

---

## 6. Persyaratan Non-Fungsional & Teknis

* **Tech Stack Rekomendasi:** Next.js (App Router) atau React + Vite + Tailwind CSS + Lucide React, di-*deploy* ke Vercel.
* **Dependensi Utama:**

  ```bash
  npm install gsap @gsap/react lenis motion lucide-react
  ```
* **Optimasi Gambar:** Semua foto dokumentasi wajib dikompres ke format `.webp` (ukuran < 200KB per foto) agar *loading* tetap cepat saat dibuka dari iklan seluler.
* **SEO Lokal & Metadata:**
  * **Title Tag:** `Instalasi Listrik Malang | Jasa Pemborong & Perbaikan Listrik Malang Raya`
  * **Meta Description:** Mencakup kata kunci *jasa instalasi listrik malang, pemborong listrik malang raya, perbaikan listrik, instalasi grounding, garansi 30 hari*.
* **Event Tracking (Opsional untuk Iklan):** Tambahkan ID khusus pada setiap tombol WhatsApp (contoh: `id="cta-whatsapp-hero"`, `id="cta-whatsapp-floating"`) untuk memudahkan integrasi Google Tag Manager / Meta Pixel.

---

## 7. Prompt Referensi Siap Pakai (Untuk *Vibe Coding*)

> *"Build a single-page responsive landing page for **Instalasi Listrik Malang** (independent electrical contractor serving Malang Raya: Kota Malang, Kab. Malang, Kota Batu) following the PRD above. Use Next.js/React, Tailwind CSS, and Lucide Icons with an Industrial Clean & Trustworthy palette (Slate-900 primary, Amber-500 accent, Green-600 WhatsApp CTA). Include sections: Sticky Navbar, Hero with Trust Badges, 3 Services Grid, Why Choose Us + Transparent Contracting Callout, Portfolio Gallery with Lightbox, 4-Step Workflow, and Google Maps Footer CTA + Floating WhatsApp Button. Setup Lenis smooth scroll globally and sync it properly with GSAP ScrollTrigger using `useGSAP`. Use **GSAP + ScrollTrigger** strictly for scroll-driven animations (staggered Hero entrance, subtle parallax on the Hero image, fade-up reveals for service cards, and a scrubbed progress line connecting the 4 steps in the workflow section). Use **Motion (`motion/react`)** strictly for micro-interactions (hover states on service cards, smooth modal/lightbox transitions with `AnimatePresence` in the portfolio gallery, and a spring-animated floating WhatsApp button). Wrap the app with `<MotionConfig reducedMotion="user">` and ensure all animations only animate `transform` and `opacity` for 60fps mobile performance."*