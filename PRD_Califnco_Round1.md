# Product Requirements Document (PRD) — Califnco Round 1 Assignment
**Posisi:** Software Developer (Fresher)  
**Proyek:** E-Commerce Water Purifier & AI Automation (Califnco)  
**Deadline:** 02 Desember 2026 pukul 11:59 PM IST  

---

## 1. Ringkasan Eksekutif
Dokumen ini mendefinisikan spesifikasi teknis dan fungsional untuk **Round 1 Technical Assignment Califnco**. Proyek ini terdiri dari dua pilar utama:
1. **Aplikasi E-Commerce & Admin Panel (75 Poin):** Aplikasi mobile cross-platform (Android) untuk penjualan pemurni air (*water purifier*) dengan dua tipe pengguna (Customer & Dealer) serta Admin Panel berbasis web yang di-deploy ke Vercel.
2. **Otomatisasi AI (25 Poin):** Workflow otomatis harian untuk menghasilkan gambar produk dan *caption* via AI, lalu mempostingnya ke Instagram (serta bonus WhatsApp Status).
3. **Bonus (+15 Poin):** Otomatisasi WhatsApp Status via WAHA dan peningkatan UI/UX.

---

## 2. Lingkup Fungsional & Spesifikasi Teknis

### A. Aplikasi Mobile (Customer & Dealer)
- **Katalog Produk:** Minimal 50+ item (purifier, dispenser, pompa, filter, suku cadang). Gambar produk realistis & sesuai nama.
- **Autentikasi & Database:** Firebase Auth & Firestore (Free Spark plan).
- **Peran Pengguna:**
  - **Customer:** Registrasi/Login, lihat katalog, keranjang belanja, *checkout* (Razorpay Test Mode `rzp_test_`), riwayat pesanan, booking servis, profil, dan push notifications (FCM).
  - **Dealer:** Login dengan peran khusus "Dealer", melihat harga grosir khusus (lebih rendah dari customer), pemesanan massal (*bulk order*), dan riwayat pesanan.
- **Fitur Pendukung:**
  - Peta/Lokasi: OpenStreetMap / MapTiler / Geoapify (bebas biaya tanpa kartu kredit).
  - Notifikasi: EmailJS (Email) & TextBee (SMS).
  - Gambar Hosting: Cloudinary atau ImgBB (menghindari limit Firebase Storage).

### B. Admin Panel (Web)
- **Manajemen Pesanan:** Melihat dan mengelola daftar pesanan masuk dari aplikasi mobile.
- **Manajemen Dealer:** Menyetujui (*approve*) atau menolak (*reject*) registrasi dealer baru.
- **Service Desk:** Mengelola permintaan servis dari pelanggan.
- **Deployment:** Wajib di-deploy live di **Vercel** dengan URL yang dapat diakses publik.

### C. Otomatisasi AI (n8n / Make.com)
- **Jadwal:** Berjalan otomatis 1 kali sehari (tanpa intervensi manual).
- **Proses Workflow:**
  1. Mengambil data produk dari katalog / Google Sheets.
  2. Menghasilkan gambar produk berbasis AI (Hugging Face Inference API / Stable Diffusion).
  3. Menghasilkan *caption* dan *hashtag* menarik via LLM (Gemini / Groq / OpenAI).
  4. Memposting otomatis ke Instagram via Meta Graph API.
  5. *(Bonus +10 Pts)* Memposting otomatis ke WhatsApp Status via WAHA (WhatsApp HTTP API lokal di Docker).

---

## 3. Kriteria Penilaian & Scoring (100 Poin)

| Kategori | Detail Kriteria | Poin |
| :--- | :--- | :---: |
| **Mobile App** | Core functionality (Customer, Dealer, Admin working) | 30 |
| **UI/UX & Imagery**| UI polish, animasi, gambar produk realistis & relevan | 15 |
| **Code Quality** | Struktur kode bersih & arsitektur rapi | 10 |
| **Firebase** | Integrasi Auth, Firestore, FCM push alerts | 8 |
| **Payments** | Razorpay checkout flow (Test Mode) | 5 |
| **Maps** | Integrasi lokasi/alamat (alternatif gratis) | 4 |
| **Notifications** | Email & SMS notifications aktif | 3 |
| **AI Automation** | Jadwal harian otomatis (tanpa manual) | 10 |
| **AI Imagery** | Gambar produk hasil AI pada postingan | 8 |
| **AI Caption** | Caption & hashtag hasil AI | 7 |
| **TOTAL** | | **100 Pts** |
| **Bonus** | WhatsApp Status via WAHA (+10) & App Polish (+5) | +15 |

---

## 4. Ketentuan Pengiriman (Submission)
1. **Screen Recording Wajib:** Rekaman layar demo live yang menunjukkan 3 hal tersinkronisasi dalam satu alur:
   - Membuat pesanan di **Mobile App**.
   - Pesanan langsung muncul di **Admin Panel**.
   - Data database langsung terupdate di **Firebase Firestore**.
2. **Link Proyek:** Repository GitHub, URL Live Admin Panel (Vercel), dan link Video Recording.
3. **Permission:** Semua link wajib diatur ke *"Anyone with the link can view"*.
