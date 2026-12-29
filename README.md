# GEMA-5171 : Generator dan Manajemen Laporan Perjalanan Dinas BPS Kota Denpasar

Aplikasi Web App **BPS Kota Denpasar (5171)** dengan arsitektur **Frontend HTML di GitHub Pages** dan **Backend API di Google Apps Script** (terhubung ke **Google Sheets**, **Google Docs**, dan **Google Drive**) untuk membuat laporan perjalanan dinas (Perjadin) berformat PDF secara otomatis, lengkap dengan dukungan multi-kegiatan, form dinamis, wilayah kerja statistik berjenjang (`MasterWilkerstat`), kompresi foto di browser, pemantauan duplikat & hapus lengkap laporan, kontrol versi, serta Panel Admin dengan Role-Based Access Control (RBAC).

> **URL Aplikasi (GitHub Pages)**
> - **Portal Petugas:** `https://bps-kota-denpasar.github.io/gema5171/`
> - **Form per Kegiatan:** `https://bps-kota-denpasar.github.io/gema5171/?kegiatan=<Kode_Kegiatan>`
> - **Panel Admin:** `https://bps-kota-denpasar.github.io/gema5171/admin.html`

---

## Fitur Utama

### 1. Portal Petugas & Form Pelaporan Dinamis (`index.html`)
- **Portal & Header Berikon GEMA-5171**: Header selalu menampilkan ikon aplikasi **GEMA-5171**, nama aplikasi, dan subjudul instansi di halaman Portal maupun Form.
- **Alur Pilih Nama -> Kegiatan -> Form**: Saat membuka URL utama, petugas memilih nama terlebih dahulu, lalu memilih salah satu kegiatan aktif (lengkap dengan info **Periode Pelaksanaan**), sehingga nama petugas otomatis terisi pada formulir.
- **Form Dinamis & Master Wilkerstat**: Tampilan form menyesuaikan field yang dibutuhkan kegiatan (wajib: **Nama Petugas**, **Tanggal**, **Foto 1 & Foto 2**; sisanya mengikuti template Google Docs termasuk tipe `time`, `textarea`, `select`, `repeater`, dan `wilkerstat` 4 level).
- **Pembatasan Rentang Tanggal Kegiatan**: Tanggal yang bisa dipilih dibatasi otomatis sesuai `Tanggal_Mulai` s.d. `Tanggal_Selesai` kegiatan (baik di datepicker Flatpickr maupun validasi server `Code.js`).
- **Validasi 1 Petugas = 1 Laporan Per Tanggal (2 Langkah)**:
  - **Langkah 1 (Saat Mengisi Form)**: Saat nama petugas dipilih, aplikasi otomatis memuat daftar tanggal terpakai via `getUsedDatesForPetugas`, menonaktifkan tanggal tersebut di datepicker Flatpickr, dan menampilkan peringatan inline merah jika tanggal sudah terisi.
  - **Langkah 2 (Saat Submit / Server-Side)**: `processFormSubmission` memvalidasi ulang ke `Log_Submissions` sebelum upload file Drive dan kembali di dalam `LockService` penulisan untuk mencegah bentrok/race condition.
- **URL Khusus Per Kegiatan**: Mendukung parameter `?kegiatan=<Kode_Kegiatan>` untuk membuka formulir kegiatan tertentu secara langsung (tetap tersedia tombol `<- Ganti Petugas / Kegiatan`).
- **Desain Responsif (HP, Tablet, Laptop)**: Menyesuaikan tata letak secara otomatis untuk layar HP (`<= 640px`, input `16px` anti auto-zoom), Tablet (`641px–1024px`), dan Laptop (`> 1024px`).
- **Wilkerstat Berjenjang 4 Level**: Dropdown pencarian berjenjang (`NMKEC` -> `NMDESA` -> `NMSLS` -> `IDSUBSLS`) dari sheet `MasterWilkerstat`, dilengkapi tombol segarkan dan fallback *Input Manual*.
- **Kompresi Foto & Format PDF Rapi**: Foto dokumentasi dikompresi di browser sebelum diunggah, disisipkan ke Google Docs dengan menjaga konsistensi font/gaya sekitar, dan teks kapital/Wilkerstat otomatis dirapikan ke *Title Case* pada hasil PDF.
- **Anti Double-Submit (Client + Server)**: Menggunakan `requestId` unik per sesi form, penguncian tombol submit, pengecekan idempotensi `CacheService` (`SUB_RESULT_` & `SUB_INFLIGHT_`), dan deduplikasi fingerprint konten (`SUB_FP_*`) agar laporan tidak ter-generate ganda.

### 2. Panel Admin (`admin.html` & `AdminService.js`)
- **Akses**: Dibuka melalui `admin.html` atau tombol **Panel Admin** di pojok kanan atas halaman utama.
- **RBAC Server-Side (Scoped Admin & Multi-Admin Assignment)**:
  - `SUPERADMIN`: Akses penuh seluruh kegiatan, petugas (termasuk `ALL`), `App_Config`, `Master_Admin`, **Kontrol Versi Aplikasi**, pembersihan cache `MasterWilkerstat`, serta **memberikan akses kegiatan ke satu atau beberapa akun `ADMIN`** melalui checklist **Akses Admin Kegiatan** di modal Tambah/Edit Kegiatan.
  - `ADMIN` *(Scoped per Kegiatan)*: Hanya dapat melihat dan mengelola **kegiatan yang diinput sendiri atau diberikan akses oleh `SUPERADMIN`** (`Master_Kegiatan.Created_By`), field & petugas kegiatan tersebut (tanpa `ALL`), laporan, rekap matriks, kalender monitoring, export Excel, dan riwayat penghapusan kegiatan miliknya.
- **Input Kegiatan Sederhana & Generator Template "Open" Otomatis (2 Halaman)**:
  - Input kegiatan cukup mengisi **Nama Kegiatan**, **Tanggal Mulai & Tanggal Selesai** (Plain Text `YYYY-MM-DD`), **Label Role Petugas** (opsional), dan **Mode Template** (`Generate Template Open Otomatis` atau `Template Google Docs Kustom`).
  - `Kode_Kegiatan` dan `Sheet_Rekap` (`Rekap_<KODE>`) digenerate **otomatis oleh sistem** (read-only & terkunci saat edit). Kolom `Subjudul` sudah dihapus dan digabung ke `Nama Kegiatan`.
  - Opsi **Sertakan field MasterWilkerstat (`IDSUBSLS`, `NMKEC`, `NMDESA`, `NMSLS`)** saat membuat kegiatan Open, serta tombol `+ Wilkerstat (4 Field)` di **Form Builder**.
- **Pemantauan Data Laporan, Rekap Matriks, Kalender Monitoring, Export Excel `.xlsx` & Riwayat Penghapusan**:
  - **Card KPI Dinamis**: 4 kartu KPI di tab Data Laporan otomatis berubah mengikuti filter dan sub-tab aktif.
  - Tab **Data Laporan** memiliki 4 tampilan terpadu:
    1. **Daftar Laporan**: Filter kegiatan, status duplikat (`EXACT` / `SAME_DAY`), pencarian teks, modal detail, hapus lengkap (PDF/foto ke Trash Drive + hapus baris `Log_Submissions` & `Rekap_<KODE>`), serta **Export Filter (Excel)** & **Export Semua (Excel)** berformat **native `.xlsx`** (styled, tanpa kolom duplikat, `IDSUBSLS` & tanggal berformat teks).
    2. **Rekap Petugas × Tanggal**: Matriks monitoring aturan 1 tanggal = 1 perjalanan dinas dengan **multi-filter bulan lintas bulan**, **pembatasan tanggal sesuai periode kegiatan**, filter status (`Belum Melapor` / `Sudah Melapor` / `Ada Bentrok`), **pagination baris petugas & kolom tanggal (`10/20/50/Semua`)**, klik sel untuk detail PDF, serta **Export Matriks (Excel)**.
    3. **Kalender Monitoring**: Kalender bulanan dengan **multi-filter bulan**, filter **Kegiatan**, **Petugas**, **Status Tanggal**, dan **Status Petugas Detail** (`Sudah Melapor` / `Belum Melapor`). Tanggal **sudah diambil** berwarna **merah**, **kosong** berwarna **hijau**, di luar periode **abu-abu**.
    4. **Riwayat Penghapusan (`Log_Penghapusan`)**: Mencatat otomatis siapa yang menghapus (ID, Nama, Email, Role), kapan, laporan apa, **Alasan Penghapusan**, serta jumlah file Drive/baris rekap terdampak, lengkap dengan filter & **Export Riwayat (Excel)**.
- **Kontrol Versi Aplikasi (Version Control)**:
  - Badge versi di topbar dan kartu **Kontrol Versi Aplikasi** pada tab *Pengaturan & Akun* memungkinkan `ADMIN`/`SUPERADMIN` merilis nomor versi, channel (`Production`, `Staging`, `Beta`, `Hotfix`), dan catatan perubahan (*changelog*) dengan riwayat rilis tersimpan di `App_Config`.
- **Salin URL Per Kegiatan**: Tersedia tombol **Form / Buka Form** dan **Salin URL** di Dashboard dan Master Kegiatan.
- **Form Builder & Scanner Docs**: Memindai placeholder `{{nama_key}}` pada Body, Tabel, Header, dan Footer template Google Docs untuk didaftarkan ke `Form_Fields`.
- **Tampilan Tabel Responsif**: Pada layar HP, seluruh tabel admin otomatis tampil dalam mode kartu bertumpuk (`.responsive-table`).

### 3. Keamanan Sistem
- Hashing password `v2$` (*per-user salt* + 1000 iterasi HMAC-SHA256 + `AUTH_SALT` server) dengan kompatibilitas upgrade otomatis dari hash legacy.
- Proteksi *brute-force* pada `adminLogin` (penguncian akun 10 menit setelah 5 kali gagal login).
- Pencabutan sesi aktif otomatis saat password diubah, role berubah, atau akun dinonaktifkan.
- Validasi upload gambar ketat: allowlist MIME (`image/jpeg`, `image/png`, `image/webp`, `image/gif`, tanpa SVG) + verifikasi *magic bytes* di sisi server.
- Proteksi formula injection (`escapeSheetValue_`), blokir `Sheet_Rekap` terhadap sheet sistem (`isReservedSystemSheet_`), dan blokir referensi `SHEET:` ke sheet sensitif (`Master_Admin`, `App_Config`, `Log_Submissions`).

---

## Struktur Proyek

| File / Folder | Fungsi | Status Repo GitHub |
| :--- | :--- | :--- |
| [`index.html`](index.html) | UI Portal Petugas & Form Pelaporan Dinamis (standalone GitHub Pages + fallback `google.script.run`). | ✅ Dipush |
| [`admin.html`](admin.html) | UI Panel Admin (standalone GitHub Pages + fallback `google.script.run`). | ✅ Dipush |
| [`config-frontend.js`](config-frontend.js) | Konfigurasi `GAS_API_URL` (endpoint Web App GAS), `PUBLIC_APP_URL`, serta path `index.html` & `admin.html`. | ✅ Dipush |
| [`.gitignore`](.gitignore) | Mengecualikan file backend GAS, dokumentasi internal, dan file sistem/editor dari repo frontend. | ✅ Dipush |
| [`README.md`](README.md) | Dokumentasi utama aplikasi, arsitektur, rute URL, dan panduan deploy. | ✅ Dipush |
| [`VERSIONS.md`](VERSIONS.md) | Riwayat lengkap perubahan aplikasi per tanggal (fitur, bug, solusi, catatan). | ✅ Dipush |
| `Code.js` | Router API `doPost(e)` + health-check `doGet(e)`, allowlist `getApiActionMap_()`, bootstrap (`getAppBootstrapData`), pemrosesan submit (`processFormSubmission`), format *Title Case* laporan, placeholder Docs (menjaga font sekitar), generator PDF, dan `appendDynamicRekap_`. | Backend GAS |
| `AdminService.js` | Endpoint Panel Admin dengan otorisasi sesi & RBAC (`adminLogin`, `adminGetDashboard`, `adminGetReports`, `adminDeleteSubmissions`, `adminSaveAppVersion`, CRUD Kegiatan/Fields/Petugas/Config/Admin, scan template). | Backend GAS |
| `WilkerstatService.js` | Pembacaan, pembangunan pohon 4 level, caching, dan validasi sheet `MasterWilkerstat`. | Backend GAS |
| `Config.js` | Definisi `SHEET_NAMES` & `SHEET_HEADERS`, cache bootstrap, hashing password, sanitasi input, dan proteksi sheet sistem. | Backend GAS |
| `Setup.js` | Inisialisasi idempoten Google Sheets & folder Drive (`setupDatabase`), sinkronisasi field awal (`syncPesSe2026FieldsOnly`), dan reset password darurat (`resetAdminPasswordManual`). | Backend GAS |
| `docs/Panduan_User_GEMA-5171.pdf` | Panduan PDF penggunaan aplikasi **GEMA-5171** untuk Petugas. | Lokal |
| `docs/Panduan_Admin_GEMA-5171.pdf` | Panduan PDF pengelolaan sistem **GEMA-5171** untuk Admin & Superadmin. | Lokal |
| `AGENTS.md` | Panduan arsitektur, aturan keamanan, dan checklist untuk AI agent / pengembang. | Lokal |
| `SKILL.md` | Skill teknis pola pengembangan fitur, tipe field, dan endpoint pada repositori ini. | Lokal |

---

## Cara Setup & Deploy

### A. Backend (Google Apps Script)
1. **Siapkan Proyek Apps Script**:
   - Buat atau buka proyek Google Apps Script (standalone atau terikat ke Spreadsheet).
   - Salin seluruh file backend `.js` (`Code.js`, `AdminService.js`, `WilkerstatService.js`, `Config.js`, `Setup.js`) sebagai file `.gs` di editor Apps Script. *(File HTML tidak perlu disalin ke GAS jika dijalankan dari GitHub Pages.)*
2. **Konfigurasi Awal (`Setup.js`)**:
   - Sesuaikan `SEED_CONFIG` di `Setup.js` (`DB_SPREADSHEET_ID`, `ROOT_DRIVE_FOLDER_ID`, `INITIAL_TEMPLATE_DOC_ID`, `DEFAULT_ADMIN_EMAIL`, `TIMEZONE`) atau atur Script Property `INITIAL_ADMIN_PIN` sebelum setup pertama.
   - Jalankan fungsi `setupDatabase()` satu kali dari editor Apps Script untuk membuat seluruh sheet dan folder Drive secara idempoten.
3. **Isi Data Master**:
   - Pastikan sheet `MasterWilkerstat` berisi kolom `IDSUBSLS`, `NMKEC`, `NMDESA`, `NMSLS`.
   - Login ke Panel Admin (`admin.html`), **segera ganti password admin bawaan**, lalu kelola Kegiatan, Form Builder, dan Daftar Petugas.
4. **Deploy Backend sebagai Web App API**:
   - Klik **Deploy -> New deployment -> Web app** (atau **Deploy -> Manage deployments -> Edit -> New version -> Deploy** setiap kali memperbarui file `.gs`).
   - Atur **Execute as**: `Me` dan **Who has access**: `Anyone`.
   - Salin URL Web App yang berakhiran `/exec`. Tidak diperlukan Google Sheets REST API terpisah karena GAS mengakses Sheets/Docs/Drive secara internal.

### B. Frontend (GitHub Pages)
1. Pastikan `GAS_API_URL` di [`config-frontend.js`](config-frontend.js) sudah diisi dengan URL Web App GAS (`/exec`).
2. Push perubahan ke branch `main` repositori [`BPS-Kota-Denpasar/gema5171`](https://github.com/BPS-Kota-Denpasar/gema5171).
3. GitHub Pages aktif dari branch `main` / `/` (HTTPS enforced) dan otomatis mempublikasikan perubahan dalam ±30–60 detik.

---

## Rute URL Aplikasi

- **Portal Petugas (Pilih Nama -> Kegiatan -> Form)**: `https://bps-kota-denpasar.github.io/gema5171/`
- **Form Langsung Per Kegiatan**: `https://bps-kota-denpasar.github.io/gema5171/?kegiatan=<Kode_Kegiatan>`
- **Panel Admin**: `https://bps-kota-denpasar.github.io/gema5171/admin.html`
- **Backend API Endpoint (POST JSON)**: `<GAS_WEB_APP_URL>/exec` *(dipanggil otomatis via `fetch()` dengan `Content-Type: text/plain;charset=utf-8` untuk menghindari preflight CORS `OPTIONS`)*

---

## Diagram Alur Arsitektur (Developer Flowchart)

### A. Alur Pelaporan Petugas, Validasi 2 Langkah & Self-Edit (`index.html` -> `fetch()` -> `Code.js`)

```mermaid
flowchart TD
    A["Petugas Buka GitHub Pages"] --> B{"Ada param ?kegiatan=KODE?"}
    B -- "Tidak" --> C["Portal: Pilih Nama Petugas"]
    B -- "Ya" --> D["Buka Form Kegiatan Langsung"]
    C --> E{"Pilih Menu"}
    E -- "Buat Laporan Baru" --> F["Pilih Kegiatan (Search + Pagination)"]
    F --> D
    E -- "Daftar Perjalanan Dinas" --> G["doPost: getPetugasReports()"]
    G --> H{"Klik Edit / Input Ulang?"}
    H -- "Ya + Konfirmasi" --> I["doPost: deletePetugasReportForEdit()"]
    I --> J["Trash PDF/Foto + Hapus Log/Rekap + Catat Log_Penghapusan (SELF_EDIT)"]
    J --> D
    D --> K["doPost: getUsedDatesForPetugas() -> Disable Tanggal di Flatpickr"]
    K --> L["Validasi Langkah 1: Periode Kegiatan + Tanggal Belum Dipakai"]
    L --> M["doPost: processFormSubmission() -> Cek Idempotency Cache"]
    M --> N["Validasi Langkah 2 Pra-Upload: findExistingPetugasDateReport_()"]
    N -- "Bentrok" --> O["Tolak (Tanpa File Drive Yatim)"]
    N -- "Aman" --> P["Upload Foto + Salin Template Docs + Replace Title Case + Render PDF"]
    P --> Q["LockService: Re-check Duplikat -> Tulis Log_Submissions & Rekap_KODE (@ Text)"]
    Q --> R["Sukses + Tautan PDF"]
```

### B. Alur Panel Admin, RBAC & Template (`admin.html` -> `fetch()` -> `AdminService.js`)

```mermaid
flowchart LR
    L["doPost: adminLogin()"] --> R{"Role?"}
    R -- "SUPERADMIN" --> SA["Akses Penuh + App_Config + Master_Admin + Assign Akses Kegiatan"]
    R -- "ADMIN" --> AD["Scoped via Created_By (Multi-Admin)"]
    SA --> M["Kelola Kegiatan (Template Open / Copy Docs Viewer)"]
    AD --> M
    M --> F["Form Builder (+ Wilkerstat 4 Field / Scan Docs)"]
    M --> P["Impor Massal Petugas (Template .xlsx / .csv)"]
    M --> MON["Data Laporan: KPI Dinamis, Daftar, Rekap Matriks, Kalender (KL), Riwayat Hapus"]
    MON --> EXP["Native Export Excel (.xlsx) tanpa <?xml & tanpa Duplikat"]
```

---

## Catatan Skalabilitas Database
- Google Sheets mendukung hingga **10 juta sel** per file (~500.000 baris untuk 20 kolom).
- Disarankan tetap memakai **1 Spreadsheet per tahun anggaran** (mis. arsipkan per akhir tahun) agar validasi lintas kegiatan di `Log_Submissions` tetap cepat tanpa harus membuka banyak file Spreadsheet.

---

## Dokumentasi Tambahan

- Riwayat Perubahan: [`VERSIONS.md`](VERSIONS.md)
- Panduan Pengguna (Petugas): `docs/Panduan_User_GEMA-5171.pdf` *(lokal)*
- Panduan Administrator: `docs/Panduan_Admin_GEMA-5171.pdf` *(lokal)*
- Panduan Pengembangan & Keamanan: `AGENTS.md` dan `SKILL.md` *(lokal)*
