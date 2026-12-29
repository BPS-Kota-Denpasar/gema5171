<div align="center">

# GEMA-5171

### Generator dan Manajemen Laporan Perjalanan Dinas — BPS Kota Denpasar

[![Live Portal](https://img.shields.io/badge/Live_Portal-GitHub_Pages-4C5EE8?style=for-the-badge&logo=githubpages&logoColor=white)](https://bps-kota-denpasar.github.io/gema5171/)
[![Panel Admin](https://img.shields.io/badge/Panel_Admin-RBAC_Protected-3730A3?style=for-the-badge&logo=shield&logoColor=white)](https://bps-kota-denpasar.github.io/gema5171/admin.html)
[![Backend](https://img.shields.io/badge/Backend-Google_Apps_Script-4285F4?style=for-the-badge&logo=googleappsscript&logoColor=white)](https://github.com/BPS-Kota-Denpasar/gema5171)
[![Database](https://img.shields.io/badge/Database-Google_Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white)](https://github.com/BPS-Kota-Denpasar/gema5171)
[![Conventional Commits](https://img.shields.io/badge/Conventional_Commits-1.0.0-FE5196?style=for-the-badge&logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org/)

Aplikasi web **BPS Kota Denpasar (5171)** untuk pembuatan, pemantauan, dan pengelolaan laporan perjalanan dinas (Perjadin) berformat **PDF** secara otomatis — menggunakan arsitektur **Hybrid** (*Frontend statis di GitHub Pages* + *Backend API di Google Apps Script*).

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
- **Wilkerstat 4 Level**: Cascade `NMKEC → NMDESA → NMSLS → IDSUBSLS` dari `MasterWilkerstat` + mode *Input Manual*.
- **Kompresi Foto & PDF Rapi**: Kompresi foto di browser, font Google Docs terjaga, dan *Title Case* otomatis.
- **Anti Double-Submit**: `requestId` unik, kunci tombol submit, dan deduplikasi cache di server.
- **Loading Instan (SWR)**: Portal memakai cache *Stale-While-Revalidate* (`localStorage`, TTL 24 jam) dan sinkronisasi diam-diam di latar belakang.

    </td>
    <td width="50%" valign="top">

### Panel Admin (`admin.html`)
- **RBAC Server-Side**: `SUPERADMIN` *(akses penuh)* dan `ADMIN` *(scoped per kegiatan via `Created_By` multi-admin)*.
- **Template "Open" 2 Halaman**: Generator otomatis halaman tabel kegiatan + tanda tangan + dokumentasi 2 foto.
- **Form Builder & Scanner Docs**: Deteksi placeholder `{{key}}` otomatis serta tombol **`+ Wilkerstat (4 Field)`**.
- **Monitoring Terpadu**: **KPI Dinamis**, **Daftar Laporan**, **Rekap Petugas × Tanggal** (dengan penanda **`KL`** lintas kegiatan), **Kalender Monitoring**, dan **Riwayat Penghapusan**.
- **Export & Impor Excel Native (`.xlsx`)**: Export tanpa kolom duplikat (format Plain Text `@`) dan impor massal petugas tanpa CDN.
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
- **Audit Trail**: Setiap penghapusan laporan (Admin maupun `SELF_EDIT` petugas) tercatat di `Log_Penghapusan`.

---

## Arsitektur Sistem

```mermaid
flowchart LR
    subgraph GH["GitHub Pages (Frontend Statis)"]
        U["index.html\n(Portal & Form)"]
        A["admin.html\n(Panel Admin)"]
        C["config-frontend.js\n(GAS_API_URL)"]
    end

    subgraph GAS["Google Apps Script (Backend API)"]
        R["Code.js\ndoPost(e) Router"]
        AS["AdminService.js\nRBAC & CRUD"]
        WS["WilkerstatService.js\nCache 4 Level"]
    end

    subgraph GW["Google Workspace"]
        GS["Google Sheets\n(Database & Rekap)"]
        GD["Google Docs\n(Template)"]
        DR["Google Drive\n(Foto & PDF)"]
    end

    U & A --> C -->|"POST JSON (text/plain)"| R
    R --> AS & WS
    R & AS & WS --> GS & GD & DR
```

---

## Struktur Proyek

| File / Folder | Peran | Repo GitHub |
| :--- | :--- | :---: |
| [`index.html`](index.html) | UI Portal Petugas & Form Pelaporan Dinamis (`fetch()` + fallback `google.script.run`). | ✅ |
| [`admin.html`](admin.html) | UI Panel Admin (`fetch()` + fallback `google.script.run`). | ✅ |
| [`config-frontend.js`](config-frontend.js) | Konfigurasi `GAS_API_URL`, `PUBLIC_APP_URL`, `INDEX_PAGE_PATH`, dan `ADMIN_PAGE_PATH`. | ✅ |
| [`theme-prefs.js`](theme-prefs.js) | Tema **Indigo–Lavender** (Light & Dark Mode), kontrol **Ukuran Huruf (`85%–130%`)**, **Kerapatan**, dan **Sudut Kartu** tersimpan di `localStorage`. | ✅ |
| [`.gitignore`](.gitignore) | Mengecualikan backend GAS, dokumentasi internal, dan file sistem/editor. | ✅ |
| [`README.md`](README.md) | Dokumentasi utama aplikasi, arsitektur, dan panduan deploy. | ✅ |
| [`VERSIONS.md`](VERSIONS.md) | Riwayat perubahan aplikasi berdasarkan tanggal. | ✅ |
| `Code.js` | Router API `doPost(e)`, health-check `doGet(e)`, bootstrap, submit, PDF generator, dan rekap dinamis. | Backend GAS |
| `AdminService.js` | Endpoint Panel Admin, sesi token, RBAC, CRUD master data, export/monitoring. | Backend GAS |
| `WilkerstatService.js` | Pembacaan, cache berjenjang, dan validasi sheet `MasterWilkerstat`. | Backend GAS |
| `Config.js` | Konstanta sheet, cache bootstrap, hashing password, dan helper keamanan. | Backend GAS |
| `Setup.js` | Inisialisasi idempoten Spreadsheet/Drive (`setupDatabase`) dan reset password darurat. | Backend GAS |
| `AGENTS.md` / `SKILL.md` / `docs/` | Dokumentasi internal pengembang & panduan PDF User/Admin. | Lokal |

---

## Panduan Setup & Deploy

### 1. Backend — Google Apps Script
1. Salin seluruh file backend `.js` (`Code.js`, `AdminService.js`, `WilkerstatService.js`, `Config.js`, `Setup.js`) ke proyek Apps Script sebagai `.gs`.
2. Sesuaikan `SEED_CONFIG` di `Setup.js`, lalu jalankan `setupDatabase()` sekali (idempoten).
3. Klik **Deploy → New deployment → Web app** *(atau **Manage deployments → Edit → New version** setiap ada perubahan backend)*:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Salin URL Web App yang berakhiran `/exec`. *(Tidak perlu Google Sheets REST API terpisah.)*

### 2. Frontend — GitHub Pages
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
- **Panduan PDF Lokal:** `docs/Panduan_User_GEMA-5171.pdf` dan `docs/Panduan_Admin_GEMA-5171.pdf`.

<div align="center">
  <sub>Dikembangkan untuk <b>BPS Kota Denpasar (5171)</b> · GEMA-5171</sub>
</div>
