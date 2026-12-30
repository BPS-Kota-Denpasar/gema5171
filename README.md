<div align="center">

# GEMA-5171

### Generator dan Manajemen Laporan Perjalanan Dinas: BPS Kota Denpasar

[![Live Portal](https://img.shields.io/badge/Live_Portal-GitHub_Pages-4C5EE8?style=for-the-badge&logo=githubpages&logoColor=white)](https://bps-kota-denpasar.github.io/gema5171/)
[![Panel Admin](https://img.shields.io/badge/Panel_Admin-RBAC_Protected-3730A3?style=for-the-badge&logo=shield&logoColor=white)](https://bps-kota-denpasar.github.io/gema5171/admin.html)
[![Backend](https://img.shields.io/badge/Backend-Google_Apps_Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white)](https://github.com/BPS-Kota-Denpasar/gema5171)
[![Database](https://img.shields.io/badge/Database-Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white)](https://github.com/BPS-Kota-Denpasar/gema5171)
[![Conventional Commits](https://img.shields.io/badge/Conventional_Commits-1.0.0-FE5196?style=for-the-badge&logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org/)

Aplikasi web **BPS Kota Denpasar (5171)** untuk pembuatan, pemantauan, dan pengelolaan laporan perjalanan dinas (Perjadin) berformat **PDF** secara otomatis: menggunakan arsitektur **Hybrid** (*Frontend statis di GitHub Pages* + *Backend API di Google Apps Script*).

[Portal Petugas](https://bps-kota-denpasar.github.io/gema5171/) · [Panel Admin](https://bps-kota-denpasar.github.io/gema5171/admin.html) · [Riwayat Perubahan](VERSIONS.md)

</div>

---

## Ringkasan Akses Cepat

| Halaman | URL | Keterangan |
| :--- | :--- | :--- |
| **Portal Petugas** | `https://bps-kota-denpasar.github.io/gema5171/` | Pilih **Nama Petugas** → **Kegiatan** → **Formulir** atau **Daftar Perjalanan Dinas** |
| **Form per Kegiatan** | `https://bps-kota-denpasar.github.io/gema5171/?kegiatan=<KODE>` | Akses langsung ke form kegiatan tertentu |
| **Panel Admin** | `https://bps-kota-denpasar.github.io/gema5171/admin.html` | Manajemen kegiatan, form builder, petugas, monitoring, dan export Excel |
| **Backend API** | `<GAS_WEB_APP_URL>/exec` | Endpoint `POST` JSON internal (dikonfigurasi di [`config-frontend.js`](config-frontend.js)) |

---

## Fitur Utama

<table>
  <tr>
    <td width="50%" valign="top">

### Portal & Form Petugas (`index.html`)
- **Alur Cepat**: Pilih **Nama Petugas → Kegiatan → Form**, lengkap dengan pencarian & pagination otomatis.
- **Daftar Perjalanan Dinas**: Ringkasan pill, filter kegiatan/bulan, accordion per bulan, tautan PDF, dan **Edit / Input Ulang** (`SELF_EDIT`).
- **Validasi 1 Petugas = 1 Laporan/Tanggal (2 Langkah)**: Nonaktifkan tanggal terpakai di Flatpickr + verifikasi ulang server sebelum upload & di dalam `LockService`.
- **Wilkerstat 4 Level**: Cascade `NMKEC → NMDESA → NMSLS → IDSUBSLS` dari `Master_Wilkerstat` + mode *Input Manual*.
- **Kompresi Foto & PDF Rapi**: Kompresi foto di browser, font Google Docs terjaga, dan *Title Case* otomatis.
- **Anti Double-Submit**: `requestId` unik, kunci tombol submit, dan deduplikasi cache di server.
- **Loading Instan (SWR)**: Portal memakai cache *Stale-While-Revalidate* (`localStorage`, TTL 24 jam) dan sinkronisasi diam-diam di latar belakang.
- **Changelog 5 Versi & Popup Konfirmasi**: Tombol **Changelog** menampilkan 5 versi terakhir dalam kartu *accordion* 1-per-1 yang bisa di-scroll (khusus perubahan sisi user), dan seluruh aksi penting memakai popup konfirmasi kustom (`gemaConfirm`).

    </td>
    <td width="50%" valign="top">

### Panel Admin (`admin.html`)
- **RBAC Server-Side**: `SUPERADMIN` *(akses penuh)* dan `ADMIN` *(scoped per kegiatan via `Created_By` multi-admin)*.
- **Template "Open" 2 Halaman**: Generator otomatis halaman tabel kegiatan + tanda tangan + dokumentasi 2 foto.
- **Form Builder & Scanner Docs**: Deteksi placeholder `{{key}}` otomatis serta tombol **`+ Wilkerstat (4 Field)`**.
- **Monitoring Terpadu**: **KPI Dinamis**, **Daftar Laporan**, **Rekap Petugas × Tanggal** (dengan penanda **`KL`** lintas kegiatan), **Kalender Monitoring**, dan **Riwayat Penghapusan**.
- **Export & Impor Excel Native (`.xlsx`)**: Export tanpa kolom duplikat (format Plain Text `@`), impor massal petugas tanpa CDN (cek duplikat wajib via **NIP / Sobat ID**), dan pemilih **`Master_Mitra`** dengan format **40 kolom (`A`–`AN`)** sesuai ekspor **Manajemen Mitra / SOBAT BPS** (termasuk fitur **Import File Master Mitra** khusus `SUPERADMIN` dengan mode *Gabung / Upsert* atau *Ganti Semua*).
- **Real-Time Testing & Audit (`SUPERADMIN`)**: Tab khusus **Testing & Audit** yang menampilkan skor kesiapan sistem (*SVG Gauge*), grafik batang per kategori (**Security, Data, UI/UX, Performance**), jumlah `PASS`/`WARN`/`FAIL`, serta penjelasan tiap pengujian secara langsung.
- **Responsif Penuh**: Nyaman di HP (`<= 640px`), Tablet (`641px–1024px`), dan Laptop (`> 1024px`).

    </td>
  </tr>
</table>

---

## Keamanan & Integritas Data

- **Hashing Password `v2$`**: *Per-user salt* + 1000 iterasi HMAC-SHA256 + `AUTH_SALT` server (min. 8 karakter).
- **Proteksi Brute-Force & Sesi**: Penguncian login 10 menit setelah 5 gagal login + pencabutan sesi aktif otomatis saat password/role/status berubah.
- **Allowlist API `doPost(e)`**: Hanya endpoint yang terdaftar di `getApiActionMap_()` (`Code.js`) yang boleh dipanggil via HTTP `POST` (menggunakan `Content-Type: text/plain;charset=utf-8` tanpa preflight CORS).
- **Validasi Upload & Sanitasi**: Allowlist MIME (tanpa SVG) + *magic bytes*, escaping formula injection (`escapeSheetValue_`), serta proteksi sheet sistem (`isReservedSystemSheet_`).
- **Audit Trail**: Setiap penghapusan laporan (Admin, hapus petugas *cascade*, maupun `SELF_EDIT` petugas) tercatat di `Log_Penghapusan`.

---

## Arsitektur & Diagram Sistem

### 1. Arsitektur Hybrid (GitHub Pages + GAS API `.gs` + Auto-Sync)

```mermaid
flowchart LR
    subgraph GH["GitHub Pages & Actions (main)"]
        U["index.html\n(Portal & Form)"]
        A["admin.html\n(Panel Admin)"]
        C["config-frontend.js\n(GAS_API_URL)"]
        T["theme-prefs.js\n(Tema, Aa & Modal)"]
        GA["GitHub Actions\n(Webhook Sync)"]
    end

    subgraph GAS["Google Apps Script (.gs)"]
        R["Code.gs\ndoPost(e) Allowlist Router"]
        AS["AdminService.gs\nRBAC, Mitra & Cascade Delete"]
        WS["WilkerstatService.gs\nCache 4 Level"]
        ST["Setup.gs\nSync Versi & PDF"]
    end

    subgraph GW["Google Workspace"]
        GS["Google Sheets\n(13 Sheet Database)"]
        GD["Google Docs\n(Template Open / Kustom)"]
        DR["Google Drive\n(PDF, Foto, Panduan & Pedoman)"]
    end

    U & A --> T
    U & A --> C -->|"POST JSON (text/plain)"| R
    GA -->|"Webhook POST (Secret)"| ST
    R --> AS & WS
    R & AS & WS & ST --> GS & GD & DR
```

**Penjelasan:**
- **GitHub Pages** menyajikan file statis (`index.html`, `admin.html`, `config-frontend.js`, `theme-prefs.js`) lewat CDN sehingga *first load* cepat tanpa dibungkus iframe Google Apps Script.
- Seluruh komunikasi ke backend dikirim sebagai `POST` JSON dengan `Content-Type: text/plain;charset=utf-8` ke endpoint `doPost(e)` (`Code.gs`) agar tidak memicu *preflight* CORS `OPTIONS`.
- **GitHub Actions Webhook** otomatis menyinkronkan `VERSIONS.md` ke sheet `Riwayat_Versi` dan `docs/*.pdf` ke folder Google Drive **`Panduan`** & **`Pedoman`** setiap kali ada push ke branch `main`.
- **Google Apps Script (`.gs`)** di-push dan di-deploy langsung menggunakan **`clasp.cmd`** (`clasp.cmd push --force` + `clasp.cmd deploy`) tanpa copy-paste manual.

### 2. Activity Diagram: Alur Pelaporan Petugas, Validasi 2 Langkah & Self-Edit

```mermaid
flowchart TD
    A["Petugas Buka GitHub Pages"] --> S{"Ada cache SWR\ndi localStorage?"}
    S -- "Ya" --> S1["Tampilkan Portal Instan\n+ Revalidasi Background"]
    S -- "Tidak" --> S2["Fetch getAppBootstrapData()"]
    S1 & S2 --> B{"Ada param ?kegiatan=KODE?"}
    B -- "Tidak" --> C["Portal: Pilih Nama Petugas"]
    B -- "Ya" --> D["Buka Form Kegiatan Langsung"]
    C --> E{"Pilih Menu"}
    E -- "Buat Laporan Baru" --> F["Pilih Kegiatan\n(Search + Pagination)"]
    F --> D
    E -- "Daftar Perjalanan Dinas" --> G["getPetugasReports()"]
    G --> H{"Klik Edit / Input Ulang?"}
    H -- "Ya + Konfirmasi" --> I["deletePetugasReportForEdit()"]
    I --> J["Trash PDF/Foto + Hapus Log/Rekap\n+ Catat Log_Penghapusan (SELF_EDIT)"]
    J --> D
    D --> K["getUsedDatesForPetugas()\nDisable Tanggal di Flatpickr"]
    K --> L["Validasi Langkah 1:\nPeriode Kegiatan + Tanggal Belum Terpakai"]
    L --> M["processFormSubmission()\nCek Idempotency Cache (requestId & FP)"]
    M --> N["Validasi Langkah 2 Pra-Upload:\nfindExistingPetugasDateReport_()"]
    N -- "Bentrok" --> O["Tolak Request\n(Tanpa File Drive Yatim)"]
    N -- "Aman" --> P["Upload Foto + Salin Template Docs\n+ Replace Title Case + Render PDF"]
    P --> Q["LockService: Re-check Duplikat\nTulis Log_Submissions & Rekap_KODE (@ Text)"]
    Q --> R["Sukses + Tautan PDF"]
```

**Penjelasan:**
- **Cache SWR:** Saat petugas membuka portal kembali, daftar kegiatan langsung tampil dari `localStorage` sambil diperbarui diam-diam di latar belakang (input form tidak ter-reset bila user sedang mengetik).
- **2 Jalur Masuk:** Tanpa parameter URL masuk ke **Portal** (*Pilih Nama → Kegiatan / Daftar Perjalanan Dinas*); dengan `?kegiatan=KODE` langsung membuka formulir kegiatan tersebut.
- **Validasi 1 Petugas = 1 Laporan/Tanggal (2 Langkah):** Langkah 1 menonaktifkan tanggal terpakai di datepicker Flatpickr; Langkah 2 memeriksa ulang di server (`findExistingPetugasDateReport_`) **sebelum upload Drive** (mencegah file yatim) dan kembali **di dalam `LockService`** (mencegah *race condition*).
- **Self-Edit (`SELF_EDIT`):** Petugas dapat memperbaiki laporan melalui *Daftar Perjalanan Dinas*. Laporan lama (PDF, foto, baris Log/Rekap) dihapus dengan jejak audit ke `Log_Penghapusan`, lalu formulir dibuka kembali.

### 3. Sequence Diagram: SWR & Optimistic UI

```mermaid
sequenceDiagram
    actor User as Admin / Petugas
    participant UI as Browser (GitHub Pages)
    participant LS as localStorage (SWR)
    participant GAS as GAS doPost(e)
    participant DB as Google Sheets

    Note over User,DB: Pola Stale-While-Revalidate (SWR)
    User->>UI: Buka Portal / Panel Admin
    UI->>LS: Baca cache (TTL 12-24 jam)
    LS-->>UI: Data cache tersedia
    UI-->>User: Render UI Instan (tanpa overlay loading)
    UI->>GAS: POST getAppBootstrapData / adminGetDashboard
    GAS->>DB: Ambil data terbaru
    DB-->>GAS: Rows
    GAS-->>UI: JSON fresh data
    UI->>LS: Perbarui cache SWR

    Note over User,DB: Pola Optimistic UI (Toggle Status Kegiatan)
    User->>UI: Toggle Aktif / Nonaktif
    UI-->>User: Status langsung berubah (menyimpan...)
    UI->>GAS: POST adminToggleKegiatanStatus
    alt Berhasil
        GAS->>DB: Update Status_Aktif
        GAS-->>UI: ok: true
        UI->>LS: Sinkronkan cache SWR
    else Gagal
        GAS-->>UI: ok: false / error
        UI-->>User: Rollback ke status semula + Toast error
    end
```

**Penjelasan:**
- **SWR (*Stale-While-Revalidate*):** Digunakan untuk aksi **baca** (*Portal* TTL 24 jam, *Panel Admin* TTL 12 jam per email tanpa menyimpan token/password) sehingga perpindahan halaman terasa instan.
- **Optimistic UI:** Digunakan untuk aksi **ringan & aman** seperti toggle status Aktif/Nonaktif kegiatan di Panel Admin. Bila server menolak, status otomatis kembali ke nilai semula (*rollback*).
- Aksi kritis (**Submit Laporan**, **Login**, **Ganti Password**, **Hapus Laporan**) tetap menunggu konfirmasi server (*synchronous*).

### 4. Diagram RBAC & Alur Panel Admin

```mermaid
flowchart LR
    L["adminLogin()"] --> V{"Role Akun?"}
    V -- "SUPERADMIN" --> SA["Akses Penuh:\nImport Master_Mitra (40 Kol.),\nApp_Config, Master_Admin, Versi,\nAssign Multi-Admin, Cache Wilkerstat"]
    V -- "ADMIN" --> AD["Scoped per Kegiatan\n(Created_By Multi-Admin)"]
    SA & AD --> K["Kelola Kegiatan\n(Template Open 2 Hal / Docs Kustom)"]
    K --> FB["Form Builder\n(+ Wilkerstat 4 Field / Scan Docs)"]
    K --> PT["Master Petugas:\nWajib NIP/Sobat ID, Impor .xlsx,\nPilih Mitra (Detail), Hapus Cascade"]
    K --> MN["Data Laporan:\nKPI Dinamis, Daftar, Rekap Matriks,\nKalender (KL), Riwayat Hapus"]
    MN --> EX["Export Native Excel (.xlsx)\nPlain Text @ tanpa Duplikat"]
```

**Penjelasan:**
- **`SUPERADMIN`:** Memiliki akses penuh ke seluruh kegiatan, **Import File `Master_Mitra` (40 kolom)**, `App_Config`, `Master_Admin`, Kontrol Versi, cache `Master_Wilkerstat`, dan pemberian akses multi-admin pada kegiatan.
- **`ADMIN` (*Scoped*):** Hanya melihat dan mengelola kegiatan yang `Created_By`-nya memuat `Admin_ID` atau email miliknya. Di **Rekap Matriks** & **Kalender**, penanda **`KL`** hanya menginformasikan bentrok tanggal lintas kegiatan tanpa membocorkan PDF/foto/alamat kegiatan lain.
- **Export Native `.xlsx`:** Dibuat langsung di browser tanpa CDN eksternal dengan format **Plain Text (`@`)** agar `IDSUBSLS` (16 digit) dan tanggal tidak rusak di Excel.

### 5. ER Diagram: Struktur Relasi Google Sheets (Crow's Foot)

```mermaid
erDiagram
    MASTER_ADMIN }o--o{ MASTER_KEGIATAN : "mengelola (M:N via Created_By)"
    MASTER_KEGIATAN ||--o{ FORM_FIELDS : "memiliki field (1:N)"
    MASTER_KEGIATAN ||--o{ MASTER_PETUGAS : "memiliki petugas / ALL (1:N)"
    MASTER_MITRA ||--o{ MASTER_PETUGAS : "sumber opsional SOBAT ID (1:0..N)"
    MASTER_KEGIATAN ||--o{ LOG_SUBMISSIONS : "mencatat laporan (1:N)"
    MASTER_PETUGAS ||--o{ LOG_SUBMISSIONS : "melapor 1/tanggal (1:N)"
    MASTER_WILKERSTAT ||--o{ LOG_SUBMISSIONS : "referensi IDSUBSLS (1:0..N)"
    LOG_SUBMISSIONS ||--o| LOG_PENGHAPUSAN : "audit saat dihapus (1:0..1)"
    LOG_SUBMISSIONS ||--|| REKAP_KODE : "disalin ke rekap (1:1)"
```

**Penjelasan Kardinalitas:**
- **`MASTER_ADMIN }o--o{ MASTER_KEGIATAN` (`M:N`):** Satu admin dapat mengelola banyak kegiatan, dan satu kegiatan dapat diakses oleh banyak admin (`Created_By` dipisah koma).
- **`MASTER_KEGIATAN ||--o{ FORM_FIELDS` (`1:N`):** Satu kegiatan memiliki banyak definisi kolom formulir dinamis.
- **`MASTER_MITRA ||--o{ MASTER_PETUGAS` (`1:0..N`):** Satu mitra di `Master_Mitra` (40 kolom Manajemen Mitra) dapat dipilih ke banyak kegiatan di `Master_Petugas`.
- **`MASTER_PETUGAS ||--o{ LOG_SUBMISSIONS` (`1:N`):** Satu petugas dapat mengirim banyak laporan pada tanggal berbeda (maks. 1 laporan per tanggal lintas seluruh kegiatan).
- **`LOG_SUBMISSIONS ||--o| LOG_PENGHAPUSAN` (`1:0..1`):** Setiap laporan yang dihapus (oleh Admin, hapus petugas *cascade*, atau `SELF_EDIT`) dicatat ke `Log_Penghapusan`.
- **`LOG_SUBMISSIONS ||--|| REKAP_KODE` (`1:1`):** Setiap laporan tersimpan memiliki 1 baris koresponden pada sheet `Rekap_<KODE>`.

### 6. State Diagram: Siklus Hidup Laporan Perjalanan Dinas

```mermaid
stateDiagram-v2
    [*] --> DraftForm : Pilih Nama & Kegiatan
    DraftForm --> ValidasiClient : Pilih Tanggal & Isi Field
    ValidasiClient --> DraftForm : Tanggal Terpakai / Di Luar Periode
    ValidasiClient --> MemprosesServer : Submit (requestId unik)
    MemprosesServer --> Ditolak : Bentrok / Duplikat / File Invalid
    Ditolak --> DraftForm : Perbaiki Input
    MemprosesServer --> Tersimpan : PDF Dibuat & Tercatat di Log/Rekap
    Tersimpan --> DihapusAudit : Admin / Hapus Petugas (Cascade) / SELF_EDIT
    DihapusAudit --> DraftForm : Input Ulang (SELF_EDIT)
    DihapusAudit --> [*]
```

**Penjelasan:**
- **`DraftForm → ValidasiClient`:** Petugas mengisi formulir; tanggal di luar periode kegiatan atau sudah terpakai otomatis diblokir di sisi browser.
- **`MemprosesServer → Ditolak`:** Jika terjadi bentrok tanggal, duplikat `requestId`/konten, atau file gambar tidak valid (bukan magic bytes JPEG/PNG/WEBP/GIF), request ditolak tanpa menulis file sampah ke Drive.
- **`Tersimpan → DihapusAudit`:** Penghapusan oleh Admin, penghapusan petugas (*cascade delete* seluruh data petugas di kegiatan terkait), maupun **Edit / Input Ulang (`SELF_EDIT`)** selalu mencatat siapa, kapan, dan alasannya ke `Log_Penghapusan`.

---

## Struktur Proyek

| File / Folder | Peran | Repo GitHub |
| :--- | :--- | :---: |
| [`index.html`](index.html) | UI Portal Petugas & Form Pelaporan Dinamis (`fetch()` + fallback `google.script.run`). | ✅ |
| [`admin.html`](admin.html) | UI Panel Admin (`fetch()` + fallback `google.script.run`). | ✅ |
| [`config-frontend.js`](config-frontend.js) | Konfigurasi `GAS_API_URL`, `PUBLIC_APP_URL`, `INDEX_PAGE_PATH`, dan `ADMIN_PAGE_PATH`. | ✅ |
| [`theme-prefs.js`](theme-prefs.js) | Tema **Indigo–Lavender** (Light & Dark Mode), kontrol **Ukuran Huruf (`85%–130%`)**, **Kerapatan**, dan **Sudut Kartu** tersimpan di `localStorage`. | ✅ |
| [`docs/*.pdf`](docs/) | [`Panduan_User`](docs/Panduan_User_GEMA-5171.pdf), [`Panduan_Admin`](docs/Panduan_Admin_GEMA-5171.pdf), dan [`Buku_Pedoman_GEMA-5171`](docs/Buku_Pedoman_GEMA-5171.pdf) (tema Indigo–Lavender). | ✅ |
| [`.gitignore`](.gitignore) | Mengecualikan backend GAS, dokumentasi internal, dan file sistem/editor. | ✅ |
| [`README.md`](README.md) | Dokumentasi utama aplikasi, arsitektur, dan panduan deploy. | ✅ |
| [`VERSIONS.md`](VERSIONS.md) | Riwayat perubahan aplikasi berdasarkan tanggal. | ✅ |
| `Code.gs` | Router API `doPost(e)`, health-check `doGet(e)`, allowlist, submit idempoten, PDF generator, dan rekap dinamis. | Backend GAS (`clasp`) |
| `AdminService.gs` | Endpoint Panel Admin, sesi token, RBAC, Import Master Mitra 40 kolom, cascade delete petugas, monitoring. | Backend GAS (`clasp`) |
| `WilkerstatService.gs` | Pembacaan, cache berjenjang, dan validasi sheet `Master_Wilkerstat`. | Backend GAS (`clasp`) |
| `Config.gs` | Konstanta 13 sheet (termasuk `Master_Mitra` 40 kolom), cache bootstrap, hashing password `v2$`, dan helper keamanan. | Backend GAS (`clasp`) |
| `Setup.gs` | Inisialisasi idempoten Spreadsheet/Drive (`setupDatabase`), webhook GitHub Actions (`syncAllFromGitHubWebhook`), dan reset password darurat. | Backend GAS (`clasp`) |
| `AGENTS.md` / `SKILLS.md` | Dokumentasi internal pengembang. | Lokal |

---

## Panduan Setup & Deploy

### 1. Backend: Google Apps Script (`.gs` via `clasp.cmd`)
1. Pastikan 5 file backend (`Code.gs`, `AdminService.gs`, `WilkerstatService.gs`, `Config.gs`, `Setup.gs`) dan `appsscript.json` terhubung via `.clasp.json`.
2. Jalankan perintah berikut untuk push & perbarui deployment live tanpa mengubah URL Web App:
   ```powershell
   clasp.cmd push --force
   clasp.cmd deploy -i AKfycbyI95vY8cOLf5fqTJd3a7F1-88IwGRg3mL3L0c0qfUjtgQ5ePOhjHxH6mDCIEWISY9CNg -d "GEMA-5171 <versi>"
   ```
3. Pastikan Web App memakai **Execute as: `Me`** dan **Who has access: `Anyone`**. *(Tidak perlu Google Sheets REST API terpisah.)*

### 2. Frontend: GitHub Pages
1. Tempel URL `/exec` ke `GAS_API_URL` di [`config-frontend.js`](config-frontend.js).
2. Commit & push ke branch `main` di [`BPS-Kota-Denpasar/gema5171`](https://github.com/BPS-Kota-Denpasar/gema5171).
3. GitHub Pages aktif otomatis dari branch `main` / `/` dengan **HTTPS enforced**.

---

## Standar Pesan Commit (Conventional Commits)

Seluruh commit pada repositori ini wajib menggunakan format:

```text
<type>(<scope>): <ringkasan singkat imperatif>
```

| Prefix | Kapan Digunakan | Contoh |
| :--- | :--- | :--- |
| `feat` | Penambahan fitur atau fungsionalitas baru | `feat(portal): tambah filter bulan pada daftar laporan` |
| `fix` | Perbaikan bug atau masalah produksi | `fix(admin): perbaiki URL salin kegiatan di luar iframe GAS` |
| `docs` | Perubahan dokumentasi (`README.md`, `VERSIONS.md`, dll.) | `docs: perbarui panduan deploy GitHub Pages` |
| `style` | Perubahan tampilan/CSS/formatting tanpa ubah logika | `style(index): rapikan spacing kartu kegiatan di layar HP` |
| `refactor` | Perapian struktur kode tanpa mengubah perilaku | `refactor(api): pisahkan helper jsonResponse_ di Code.js` |
| `perf` | Peningkatan performa atau optimasi cache/query | `perf(wilkerstat): optimasi cache berjenjang di browser` |
| `chore` | Pemeliharaan rutin, konfigurasi, `.gitignore`, rename | `chore: ubah nama file HTML menjadi huruf kecil` |

---

## Skalabilitas & Dokumentasi

- **Rekomendasi Database:** Gunakan **1 Spreadsheet per tahun anggaran** (batas Google Sheets 10 juta sel) agar validasi lintas kegiatan di `Log_Submissions` tetap cepat.
- **Riwayat Perubahan:** Lihat [`VERSIONS.md`](VERSIONS.md) *(setiap perubahan wajib memperbarui seluruh file `.md`)*.
- **Panduan PDF Resmi** *(tercatat pula di sheet `Riwayat_Panduan` & `Riwayat_Pedoman` dengan folder Drive `Panduan` & `Pedoman`)*:
  - [Panduan User (`Panduan_User_GEMA-5171.pdf`)](docs/Panduan_User_GEMA-5171.pdf): juga tersedia di tombol **Panduan** Portal Petugas
  - [Panduan Admin (`Panduan_Admin_GEMA-5171.pdf`)](docs/Panduan_Admin_GEMA-5171.pdf): juga tersedia di tombol **Panduan** Panel Admin
  - [Buku Pedoman Aplikasi (`Buku_Pedoman_GEMA-5171.pdf`)](docs/Buku_Pedoman_GEMA-5171.pdf): pendahuluan, daftar isi, latar belakang, arsitektur, seluruh diagram + penjelasan, keamanan, dan deploy

---

## Kontributor

| Akun | Peran |
| :--- | :--- |
| [<img src="https://github.com/irazendr.png" width="24" height="24" alt="irazendr" /> **@irazendr**](https://github.com/irazendr) | Pengembang & Pengelola Utama GEMA-5171 (BPS Kota Denpasar) |
| [**BPS-Kota-Denpasar**](https://github.com/BPS-Kota-Denpasar) | Organisasi & Hosting Resmi GitHub Pages |

<div align="center">
  <sub>© 2026 <b>Badan Pusat Statistik Kota Denpasar (5171)</b> · GEMA-5171</sub>
</div>
