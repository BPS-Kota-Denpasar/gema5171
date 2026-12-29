/**
 * config-frontend.js
 * Konfigurasi koneksi Frontend (GitHub Pages) ke Backend (Google Apps Script).
 *
 * Cara pakai:
 * 1. Deploy Google Apps Script sebagai Web App (Execute as: Me, Who has access: Anyone).
 * 2. Salin URL Web App yang berakhiran "/exec" ke GAS_API_URL di bawah ini.
 * 3. Upload seluruh file HTML + file ini ke repositori GitHub Pages.
 */
window.GEMA_CONFIG = {
    // WAJIB DIISI: URL Web App Google Apps Script (berakhiran /exec)
    // Contoh: 'https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxxxxx/exec'
    GAS_API_URL: 'https://script.google.com/macros/s/AKfycbyI95vY8cOLf5fqTJd3a7F1-88IwGRg3mL3L0c0qfUjtgQ5ePOhjHxH6mDCIEWISY9CNg/exec',

    // OPSIONAL: Kosongkan agar otomatis mengikuti URL GitHub Pages saat ini.
    // Isi hanya jika ingin memaksa base URL tertentu (misal custom domain).
    PUBLIC_APP_URL: '',

    // Nama file Portal & Panel Admin di GitHub Pages (case-sensitive di Linux/GitHub Pages).
    INDEX_PAGE_PATH: 'Index.html',
    ADMIN_PAGE_PATH: 'Admin.html'
};
