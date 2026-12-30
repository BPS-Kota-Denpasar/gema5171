/**
 * theme-prefs.js
 * Tema Dashboard (Palette Indigo-Lavender), Dark Mode, dan Pengaturan Tampilan
 * (Ukuran Huruf, Kerapatan, Sudut Kartu) untuk GEMA-5171 (index.html & admin.html).
 */
(function () {
    'use strict';

    var STORAGE_KEY = 'gema_ui_prefs_v1';
    var DEFAULTS = {
        theme: 'light',      // 'light' | 'dark'
        fontScale: 100,      // 85..130 (%)
        density: 'normal',   // 'compact' | 'normal' | 'comfortable'
        radius: 18           // 10 | 18 | 24 (px)
    };

    function loadPrefs() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return Object.assign({}, DEFAULTS);
            var parsed = JSON.parse(raw);
            return {
                theme: parsed.theme === 'dark' ? 'dark' : 'light',
                fontScale: Math.min(130, Math.max(85, Number(parsed.fontScale) || 100)),
                density: ['compact', 'normal', 'comfortable'].indexOf(parsed.density) >= 0 ? parsed.density : 'normal',
                radius: [10, 18, 24].indexOf(Number(parsed.radius)) >= 0 ? Number(parsed.radius) : 18
            };
        } catch (e) {
            return Object.assign({}, DEFAULTS);
        }
    }

    function savePrefs(prefs) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        } catch (e) { }
    }

    var state = loadPrefs();

    function applyPrefs(p) {
        var root = document.documentElement;
        root.setAttribute('data-theme', p.theme);
        root.setAttribute('data-density', p.density);
        root.style.setProperty('--gema-scale', String(p.fontScale / 100));
        root.style.setProperty('--radius', p.radius + 'px');
        root.style.setProperty('--radius-sm', Math.max(6, Math.round(p.radius * 0.6)) + 'px');
        root.style.setProperty('--gema-radius', p.radius + 'px');

        // Scale base font size cleanly using rem multiplier variable & body size
        var basePx = (14.5 * p.fontScale) / 100;
        root.style.setProperty('--gema-base-font', basePx.toFixed(2) + 'px');
        if (p.fontScale !== 100) {
            root.setAttribute('data-font-scaled', '1');
        } else {
            root.removeAttribute('data-font-scaled');
        }

        // Update control UI if mounted
        var panel = document.getElementById('gemaPrefsPanel');
        if (!panel) return;

        panel.querySelectorAll('[data-pref-theme]').forEach(function (btn) {
            btn.classList.toggle('is-active', btn.getAttribute('data-pref-theme') === p.theme);
        });
        panel.querySelectorAll('[data-pref-density]').forEach(function (btn) {
            btn.classList.toggle('is-active', btn.getAttribute('data-pref-density') === p.density);
        });
        panel.querySelectorAll('[data-pref-radius]').forEach(function (btn) {
            btn.classList.toggle('is-active', Number(btn.getAttribute('data-pref-radius')) === p.radius);
        });
        panel.querySelectorAll('[data-pref-scale]').forEach(function (btn) {
            btn.classList.toggle('is-active', Number(btn.getAttribute('data-pref-scale')) === p.fontScale);
        });

        var slider = document.getElementById('gemaFontSlider');
        var valLbl = document.getElementById('gemaFontVal');
        if (slider) slider.value = String(p.fontScale);
        if (valLbl) valLbl.textContent = p.fontScale + '%';

        var fabIcon = document.getElementById('gemaFabThemeIcon');
        if (fabIcon) fabIcon.className = p.theme === 'dark' ? 'bi bi-moon-stars' : 'bi bi-sun';
    }

    function injectStyles() {
        if (document.getElementById('gemaThemeStyles')) return;
        var css = [
            /* ===== LIGHT MODE — Indigo / Lavender Dashboard Palette ===== */
            ':root, html[data-theme="light"] {',
            '  --primary: #4C5EE8;',
            '  --primary-dark: #3B4CD6;',
            '  --primary-soft: #EBEEFF;',
            '  --navy: #0F1D63;',
            '  --accent: #7D8CFA;',
            '  --dark: #141B41;',
            '  --text: #141B41;',
            '  --gray: #6B7394;',
            '  --text-muted: #6B7394;',
            '  --bg: #F4F5FC;',
            '  --white: #FFFFFF;',
            '  --surface: #FFFFFF;',
            '  --surface-alt: #F7F8FD;',
            '  --border: #E6E9F6;',
            '  --border-strong: #CFD5EE;',
            '  --success: #137A48;',
            '  --success-soft: #E6F7EE;',
            '  --warning: #B25E09;',
            '  --warning-soft: #FFF4E5;',
            '  --danger: #C93B3B;',
            '  --danger-soft: #FDECEC;',
            '  --info: #3C4FD6;',
            '  --info-soft: #EBEEFF;',
            '  --info-bg: #EBEEFF;',
            '  --info-border: #CDD5FF;',
            '  --info-text: #2E3FB8;',
            '  --warn-bg: #FFF4E5;',
            '  --warn-border: #FCD9A4;',
            '  --warn-text: #9A4E04;',
            '  --shadow-sm: 0 2px 10px rgba(15, 29, 99, 0.04);',
            '  --shadow-md: 0 8px 28px rgba(15, 29, 99, 0.07);',
            '  --shadow-lg: 0 20px 48px rgba(15, 29, 99, 0.14);',
            '  --radius: 18px;',
            '  --radius-sm: 11px;',
            '  --gema-scale: 1;',
            '  --gema-base-font: 14.5px;',
            '}',

            /* ===== DARK MODE — Deep Navy Indigo ===== */
            'html[data-theme="dark"] {',
            '  --primary: #7585FF;',
            '  --primary-dark: #8C9AFF;',
            '  --primary-soft: rgba(117, 133, 255, 0.18);',
            '  --navy: #EEF1FF;',
            '  --accent: #9AA7FF;',
            '  --dark: #EEF1FF;',
            '  --text: #EEF1FF;',
            '  --gray: #9AA4CC;',
            '  --text-muted: #9AA4CC;',
            '  --bg: #0B1026;',
            '  --white: #131A38;',
            '  --surface: #131A38;',
            '  --surface-alt: #1A234A;',
            '  --border: #253060;',
            '  --border-strong: #344382;',
            '  --success: #34D399;',
            '  --success-soft: rgba(16, 185, 129, 0.16);',
            '  --warning: #FBBF24;',
            '  --warning-soft: rgba(245, 158, 11, 0.16);',
            '  --danger: #F87171;',
            '  --danger-soft: rgba(239, 68, 68, 0.16);',
            '  --info: #93A3FF;',
            '  --info-soft: rgba(117, 133, 255, 0.18);',
            '  --info-bg: rgba(117, 133, 255, 0.15);',
            '  --info-border: rgba(117, 133, 255, 0.35);',
            '  --info-text: #C2CBFF;',
            '  --warn-bg: rgba(245, 158, 11, 0.14);',
            '  --warn-border: rgba(245, 158, 11, 0.35);',
            '  --warn-text: #FCD34D;',
            '  --shadow-sm: 0 2px 10px rgba(0, 0, 0, 0.25);',
            '  --shadow-md: 0 10px 28px rgba(0, 0, 0, 0.38);',
            '  --shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.55);',
            '  color-scheme: dark;',
            '}',

            /* ===== Polished Component Overrides matching Dashboard Template ===== */
            'body { background-color: var(--bg) !important; color: var(--text) !important; transition: background-color .2s ease, color .2s ease; }',
            '.main-container { background: var(--surface) !important; border-color: var(--border) !important; border-radius: var(--gema-radius, 18px) !important; box-shadow: var(--shadow-md) !important; }',
            '.topbar { background: rgba(255, 255, 255, 0.88) !important; border-bottom-color: var(--border) !important; }',
            'html[data-theme="dark"] .topbar { background: rgba(19, 26, 56, 0.88) !important; }',
            '.tabs-bar { background: var(--surface) !important; border-bottom-color: var(--border) !important; }',
            '.tab-btn.active { color: var(--primary) !important; border-bottom-color: var(--primary) !important; }',
            '.card, .kpi-card, .modal-card, .login-card, .portal-card, .kegiatan-card, .form-section, .report-card, .info-box, .sub-card {',
            '  background-color: var(--surface) !important;',
            '  border-color: var(--border) !important;',
            '  border-radius: var(--gema-radius, 18px) !important;',
            '  color: var(--text) !important;',
            '}',
            '.kpi-card:hover, .kegiatan-card:hover { border-color: var(--primary) !important; box-shadow: var(--shadow-md) !important; }',
            '.kpi-value, .brand-title, .portal-title, h1, h2, h3 { color: var(--navy); }',
            '.btn-primary, .btn-submit { background: linear-gradient(135deg, #5B6EF5 0%, #4C5EE8 100%) !important; border-color: transparent !important; color: #FFFFFF !important; box-shadow: 0 6px 16px rgba(76, 94, 232, 0.28); }',
            '.btn-primary:hover, .btn-submit:hover { background: linear-gradient(135deg, #4C5EE8 0%, #3B4CD6 100%) !important; }',
            '.btn-outline { background: var(--surface) !important; color: var(--text) !important; border-color: var(--border-strong) !important; }',
            '.btn-outline:hover { background: var(--primary-soft) !important; color: var(--primary) !important; border-color: var(--primary) !important; }',
            '.badge-superadmin { background: var(--primary-soft) !important; color: var(--primary) !important; border-color: rgba(91, 110, 245, 0.35) !important; }',
            '.badge-admin { background: var(--warning-soft) !important; color: var(--warning) !important; border-color: rgba(178, 94, 9, 0.3) !important; }',
            '.app-icon-svg { box-shadow: 0 6px 14px rgba(91, 110, 245, 0.28) !important; }',

            /* Inputs, Selects, Textareas */
            'input, select, textarea { background-color: var(--surface-alt) !important; color: var(--text) !important; border-color: var(--border-strong) !important; }',
            'input:focus, select:focus, textarea:focus { border-color: var(--primary) !important; box-shadow: 0 0 0 3px var(--primary-soft) !important; outline: none; }',
            'input::placeholder, textarea::placeholder { color: var(--text-muted) !important; opacity: .75; }',

            /* Dark mode polish for ALL cards, step boxes, pagination, badges, tables, modals & hover states */
            'html[data-theme="dark"] .step-card, html[data-theme="dark"] .wilkerstat-panel, html[data-theme="dark"] .repeater-card, html[data-theme="dark"] .img-box, html[data-theme="dark"] .success-detail, html[data-theme="dark"] .confirm-card, html[data-theme="dark"] .my-rep-card, html[data-theme="dark"] .my-rep-group, html[data-theme="dark"] .auto-gen-box, html[data-theme="dark"] .dropdown-menu, html[data-theme="dark"] .mx-wrap {',
            '  background: var(--surface-alt) !important;',
            '  border-color: var(--border) !important;',
            '  color: var(--text) !important;',
            '}',
            'html[data-theme="dark"] .step-title, html[data-theme="dark"] .step-card-header, html[data-theme="dark"] .form-label, html[data-theme="dark"] .field-label, html[data-theme="dark"] .kegiatan-title, html[data-theme="dark"] .my-rep-date {',
            '  color: var(--text) !important;',
            '}',
            'html[data-theme="dark"] .step-badge { background: linear-gradient(135deg, #5B6EF5 0%, #4C5EE8 100%) !important; color: #FFFFFF !important; }',
            'html[data-theme="dark"] .brand-header { border-bottom-color: var(--primary) !important; }',
            'html[data-theme="dark"] .portal-placeholder { background: var(--surface) !important; border-color: var(--border-strong) !important; color: var(--text-muted) !important; }',
            'html[data-theme="dark"] .kegiatan-card { background: var(--surface) !important; border-color: var(--border) !important; color: var(--text) !important; }',
            'html[data-theme="dark"] .kegiatan-role-pill, html[data-theme="dark"] .my-rep-pill, html[data-theme="dark"] .my-rep-keg, html[data-theme="dark"] .mx-pill, html[data-theme="dark"] .badge-muted {',
            '  background: rgba(117, 133, 255, 0.16) !important; color: #C7D0FF !important; border-color: rgba(117, 133, 255, 0.30) !important;',
            '}',
            'html[data-theme="dark"] .mono { background: rgba(117, 133, 255, 0.14) !important; color: #DCE2FF !important; border-color: rgba(117, 133, 255, 0.28) !important; }',
            'html[data-theme="dark"] .pagination { background: var(--surface-alt) !important; border-top-color: var(--border) !important; color: var(--text-muted) !important; }',
            'html[data-theme="dark"] .pagination .btn, html[data-theme="dark"] .btn-mini, html[data-theme="dark"] .btn-outline-sm, html[data-theme="dark"] .portal-tab-btn, html[data-theme="dark"] .subtab-btn, html[data-theme="dark"] .month-chip {',
            '  background: var(--surface) !important; color: var(--text) !important; border-color: var(--border-strong) !important;',
            '}',
            'html[data-theme="dark"] .portal-tab-btn.active, html[data-theme="dark"] .subtab-btn.active, html[data-theme="dark"] .month-chip.active {',
            '  background: var(--primary) !important; color: #FFFFFF !important; border-color: var(--primary) !important;',
            '}',
            'html[data-theme="dark"] .btn-warn-sm { background: rgba(245, 158, 11, 0.16) !important; color: #FCD34D !important; border-color: rgba(245, 158, 11, 0.35) !important; }',
            'html[data-theme="dark"] .btn-danger { background: rgba(239, 68, 68, 0.16) !important; color: #FCA5A5 !important; border-color: rgba(239, 68, 68, 0.35) !important; }',
            'html[data-theme="dark"] .btn-success { background: rgba(16, 185, 129, 0.16) !important; color: #6EE7B7 !important; border-color: rgba(16, 185, 129, 0.35) !important; }',
            'html[data-theme="dark"] .mx-table thead th, html[data-theme="dark"] .mx-table thead th.mx-sticky { background: #161F42 !important; color: var(--text-muted) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] .mx-table thead th.mx-wknd { background: #1D2448 !important; color: #C7D0FF !important; }',
            'html[data-theme="dark"] .mx-table th.mx-sticky, html[data-theme="dark"] .mx-table td.mx-sticky { background: var(--surface) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] th { background: var(--surface-alt) !important; color: var(--text-muted) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] td { border-color: var(--border) !important; color: var(--text) !important; background-color: transparent; }',
            'html[data-theme="dark"] table tbody tr:hover, html[data-theme="dark"] table tbody tr:hover > td, html[data-theme="dark"] tbody tr:hover, html[data-theme="dark"] tbody tr:hover td, html[data-theme="dark"] tr:hover td { background: rgba(117, 133, 255, 0.12) !important; color: var(--text) !important; }',
            'html[data-theme="dark"] .modal-header, html[data-theme="dark"] .modal-footer, html[data-theme="dark"] .card-header { background: var(--surface-alt) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] .user-pill, html[data-theme="dark"] .version-pill, html[data-theme="dark"] .admin-link { background: var(--surface-alt) !important; color: var(--text) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] .admin-link:hover, html[data-theme="dark"] .btn-mini:hover, html[data-theme="dark"] .portal-tab-btn:hover, html[data-theme="dark"] .subtab-btn:hover, html[data-theme="dark"] .month-chip:hover, html[data-theme="dark"] .btn-outline-sm:hover { background: var(--primary-soft) !important; color: #C7D0FF !important; border-color: var(--primary) !important; }',
            'html[data-theme="dark"] .dropdown-item { color: var(--text) !important; }',
            'html[data-theme="dark"] .dropdown-item.empty, html[data-theme="dark"] .dropdown-item.info { background: var(--surface-alt) !important; color: var(--text-muted) !important; }',
            'html[data-theme="dark"] .dropdown-item:hover, html[data-theme="dark"] .dropdown-item.active { background: var(--primary-soft) !important; color: #DCE2FF !important; }',
            'html[data-theme="dark"] .dropdown-item.selected { background: rgba(117, 133, 255, 0.24) !important; color: #FFFFFF !important; }',
            'html[data-theme="dark"] .ss-mark, html[data-theme="dark"] mark { background: rgba(117, 133, 255, 0.42) !important; color: #FFFFFF !important; border-radius: 4px; padding: 0 3px; }',
            'html[data-theme="dark"] .count-pill { background: rgba(117, 133, 255, 0.20) !important; color: #C7D0FF !important; border-color: rgba(117, 133, 255, 0.35) !important; }',
            'html[data-theme="dark"] .wilkerstat-summary, html[data-theme="dark"] .date-output-badge, html[data-theme="dark"] .success-box, html[data-theme="dark"] .img-box.has-file { background: rgba(16, 185, 129, 0.14) !important; border-color: rgba(52, 211, 153, 0.35) !important; color: #A7F3D0 !important; }',
            'html[data-theme="dark"] .check-inline { color: var(--text) !important; }',
            'html[data-theme="dark"] .form-group > label { color: #CBD5E1 !important; }',
            'html[data-theme="dark"] .empty-row { color: var(--text-muted) !important; padding: 28px 16px !important; }',
            'html[data-theme="dark"] .confirm-card { background: var(--surface) !important; border: 1px solid var(--border-strong) !important; color: var(--text) !important; }',
            'html[data-theme="dark"] .confirm-card h3 { color: #FCA5A5 !important; }',
            'html[data-theme="dark"] .confirm-card p { color: #CBD5E1 !important; }',
            'html[data-theme="dark"] #gemaChangelogTitle, html[data-theme="dark"] #gemaConfirmTitle { color: #F1F5F9 !important; font-weight: 700 !important; }',
            'html[data-theme="dark"] #k_assigned_admins_list { background: var(--surface) !important; border-color: var(--border-strong) !important; }',
            'html[data-theme="dark"] #k_assigned_admins_list .check-inline { background: var(--surface-alt) !important; border-color: var(--border-strong) !important; color: var(--text) !important; }',
            'html[data-theme="dark"] #bp_file_preview { background: rgba(16, 185, 129, 0.14) !important; border-color: rgba(52, 211, 153, 0.35) !important; color: #A7F3D0 !important; }',
            'html[data-theme="dark"] .mx-pill-danger { background: rgba(239, 68, 68, 0.18) !important; border-color: rgba(248, 113, 113, 0.40) !important; color: #FCA5A5 !important; }',
            'html[data-theme="dark"] .mx-pill[style*="#ECFDF5"], html[data-theme="dark"] .mx-pill[style*="#DCFCE7"] { background: rgba(16, 185, 129, 0.16) !important; border-color: rgba(52, 211, 153, 0.38) !important; color: #6EE7B7 !important; }',
            'html[data-theme="dark"] .mx-pill[style*="#FFFBEB"] { background: rgba(245, 158, 11, 0.16) !important; border-color: rgba(251, 191, 36, 0.38) !important; color: #FCD34D !important; }',
            'html[data-theme="dark"] .mx-pill[style*="#FEE2E2"] { background: rgba(239, 68, 68, 0.18) !important; border-color: rgba(248, 113, 113, 0.40) !important; color: #FCA5A5 !important; }',
            'html[data-theme="dark"] .alert-info { background: rgba(117, 133, 255, 0.16) !important; border-color: rgba(117, 133, 255, 0.40) !important; color: #DCE2FF !important; }',
            'html[data-theme="dark"] .alert-warning { background: rgba(245, 158, 11, 0.16) !important; border-color: rgba(251, 191, 36, 0.40) !important; color: #FCD34D !important; }',
            'html[data-theme="dark"] .alert-success { background: rgba(16, 185, 129, 0.16) !important; border-color: rgba(52, 211, 153, 0.40) !important; color: #6EE7B7 !important; }',
            'html[data-theme="dark"] .alert-error, html[data-theme="dark"] .alert-danger { background: rgba(239, 68, 68, 0.16) !important; border-color: rgba(248, 113, 113, 0.40) !important; color: #FCA5A5 !important; }',
            'html[data-theme="dark"] .helper-note[style*="#FEF2F2"] { background: rgba(239, 68, 68, 0.15) !important; border-color: rgba(248, 113, 113, 0.38) !important; color: #FCA5A5 !important; }',
            'html[data-theme="dark"] .row-dup-exact, html[data-theme="dark"] .row-dup-exact > td { background: rgba(239, 68, 68, 0.14) !important; }',
            'html[data-theme="dark"] .row-dup-sameday, html[data-theme="dark"] .row-dup-sameday > td { background: rgba(245, 158, 11, 0.14) !important; }',
            '/* Dark Mode Matrix Cells (Rekap Petugas x Tanggal) */',
            'html[data-theme="dark"] .mx-cell-free { background: rgba(16, 185, 129, 0.18) !important; color: #6EE7B7 !important; border: 1px solid rgba(52, 211, 153, 0.25) !important; }',
            'html[data-theme="dark"] .mx-cell-one { background: rgba(239, 68, 68, 0.26) !important; color: #FECACA !important; border: 1px solid rgba(248, 113, 113, 0.38) !important; }',
            'html[data-theme="dark"] .mx-cell-dup { background: #B91C1C !important; color: #FFFFFF !important; box-shadow: 0 0 0 2px #FBBF24 !important; }',
            'html[data-theme="dark"] .mx-cell-other { background: rgba(117, 133, 255, 0.26) !important; color: #DCE2FF !important; border: 1px solid rgba(117, 133, 255, 0.45) !important; }',
            'html[data-theme="dark"] .mx-day-btn:hover { filter: brightness(1.22); }',
            '/* Dark Mode Calendar Monitoring Cells */',
            'html[data-theme="dark"] .cal-cell.cal-free { background: rgba(16, 185, 129, 0.14) !important; border-color: rgba(52, 211, 153, 0.32) !important; color: #6EE7B7 !important; }',
            'html[data-theme="dark"] .cal-cell.cal-taken { background: rgba(239, 68, 68, 0.20) !important; border-color: rgba(248, 113, 113, 0.38) !important; color: #FECACA !important; }',
            'html[data-theme="dark"] .cal-cell.cal-other { background: rgba(117, 133, 255, 0.20) !important; border-color: rgba(117, 133, 255, 0.42) !important; color: #DCE2FF !important; }',
            'html[data-theme="dark"] .cal-cell.cal-today { box-shadow: 0 0 0 2px var(--primary) !important; }',
            'html[data-theme="dark"] .cal-cell:hover { background-color: rgba(117, 133, 255, 0.24) !important; border-color: var(--primary) !important; color: #FFFFFF !important; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45) !important; }',
            'html[data-theme="dark"] .cal-dot-free { background: rgba(16, 185, 129, 0.35) !important; border-color: #34D399 !important; }',
            'html[data-theme="dark"] .cal-dot-taken { background: rgba(239, 68, 68, 0.40) !important; border-color: #F87171 !important; }',
            'html[data-theme="dark"] .cal-dot[style*="#EEF2FF"] { background: rgba(117, 133, 255, 0.35) !important; border-color: #818CF8 !important; }',
            'html[data-theme="dark"] .cal-dot[style*="#F1F5F9"] { background: rgba(148, 163, 184, 0.22) !important; border-color: #64748B !important; }',
            'html[data-theme="dark"] .ss-clear:hover, html[data-theme="dark"] .btn-danger:hover:not(:disabled) { background: rgba(248, 113, 113, 0.22) !important; color: #FCA5A5 !important; border-color: rgba(248, 113, 113, 0.45) !important; }',
            'html[data-theme="dark"] .btn-success:hover:not(:disabled) { background: rgba(52, 211, 153, 0.22) !important; color: #6EE7B7 !important; border-color: rgba(52, 211, 153, 0.45) !important; }',
            'html[data-theme="dark"] .btn-soft:hover:not(:disabled), html[data-theme="dark"] .btn-warn-sm:hover { background: rgba(251, 191, 36, 0.22) !important; color: #FDE68A !important; border-color: rgba(251, 191, 36, 0.45) !important; }',
            'html[data-theme="dark"] .btn-outline:hover:not(:disabled) { background: rgba(117, 133, 255, 0.16) !important; color: #DCE2FF !important; border-color: var(--primary) !important; }',
            'html[data-theme="dark"] .pw-toggle:hover, html[data-theme="dark"] .modal-close:hover { background: rgba(117, 133, 255, 0.18) !important; color: #EEF1FF !important; }',
            'html[data-theme="dark"] .tab-btn:hover { color: #DCE2FF !important; background: rgba(117, 133, 255, 0.08) !important; }',
            'html[data-theme="dark"] .my-rep-group-hdr { background: var(--surface-alt) !important; color: var(--text) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] .my-rep-group-hdr:hover { background: rgba(117, 133, 255, 0.14) !important; color: #EEF1FF !important; }',
            'html[data-theme="dark"] .my-rep-row { background: var(--surface) !important; border-color: var(--border) !important; }',
            'html[data-theme="dark"] .my-rep-row:hover { border-color: var(--primary) !important; background: rgba(117, 133, 255, 0.08) !important; }',
            'html[data-theme="dark"] .kegiatan-card:hover, html[data-theme="dark"] .kpi-card:hover { background: #182147 !important; border-color: var(--primary) !important; box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42) !important; }',
            'html[data-theme="dark"] .cal-cell.cal-out, html[data-theme="dark"] .mx-cell-out { background: #161E3D !important; border-color: var(--border) !important; color: #6B759E !important; }',
            'html[data-theme="dark"] .flatpickr-calendar { background: var(--surface) !important; border-color: var(--border) !important; box-shadow: var(--shadow-lg) !important; }',
            'html[data-theme="dark"] .flatpickr-day, html[data-theme="dark"] .flatpickr-months, html[data-theme="dark"] .flatpickr-weekday, html[data-theme="dark"] .flatpickr-monthDropdown-months, html[data-theme="dark"] .numInput { color: var(--text) !important; }',
            'html[data-theme="dark"] .flatpickr-day:hover, html[data-theme="dark"] .flatpickr-day:focus { background: var(--primary-soft) !important; border-color: var(--primary) !important; color: #EEF1FF !important; }',
            'html[data-theme="dark"] .flatpickr-day.selected, html[data-theme="dark"] .flatpickr-day.selected:hover { background: var(--primary) !important; border-color: var(--primary) !important; color: #FFFFFF !important; }',
            'html[data-theme="dark"] .flatpickr-day.flatpickr-disabled { color: rgba(154, 164, 204, 0.35) !important; }',
            'html[data-theme="dark"] .searchable-dropdown, html[data-theme="dark"] .dropdown-list, html[data-theme="dark"] .select-dropdown { background: var(--surface) !important; border-color: var(--border) !important; color: var(--text) !important; }',
            '/* Consistent Indigo hover in Light Mode (replace legacy orange #FFF7ED) */',
            'html[data-theme="light"] .admin-link:hover, html[data-theme="light"] .dropdown-item:hover, html[data-theme="light"] .dropdown-item.active, html[data-theme="light"] .btn-mini:hover { background: var(--primary-soft) !important; color: var(--primary-dark) !important; border-color: var(--primary) !important; }',

            /* ===== Density Options ===== */
            'html[data-density="compact"] .card, html[data-density="compact"] .kpi-card { padding: 12px 14px !important; }',
            'html[data-density="compact"] td, html[data-density="compact"] th { padding: 7px 10px !important; }',
            'html[data-density="comfortable"] .card, html[data-density="comfortable"] .kpi-card { padding: 24px 26px !important; }',
            'html[data-density="comfortable"] td, html[data-density="comfortable"] th { padding: 14px 16px !important; }',

            /* ===== Font Scale (applied via CSS zoom on body excluding fixed widget) ===== */
            'html[data-font-scaled="1"] body { font-size: var(--gema-base-font) !important; }',
            'html[data-font-scaled="1"] body .main-container, html[data-font-scaled="1"] body #appView, html[data-font-scaled="1"] body #loginView { font-size: var(--gema-base-font); }',
            'html[data-font-scaled="1"] body label, html[data-font-scaled="1"] body p, html[data-font-scaled="1"] body td, html[data-font-scaled="1"] body th, html[data-font-scaled="1"] body input, html[data-font-scaled="1"] body select, html[data-font-scaled="1"] body textarea, html[data-font-scaled="1"] body .btn { font-size: calc(0.95 * var(--gema-base-font)) !important; }',
            'html[data-font-scaled="1"] body h1 { font-size: calc(1.55 * var(--gema-base-font)) !important; }',
            'html[data-font-scaled="1"] body h2 { font-size: calc(1.28 * var(--gema-base-font)) !important; }',
            'html[data-font-scaled="1"] body h3 { font-size: calc(1.08 * var(--gema-base-font)) !important; }',

            /* ===== Floating Preferences Widget ===== */
            '#gemaPrefsFab {',
            '  position: fixed; right: 18px; bottom: 18px; z-index: 9998;',
            '  display: inline-flex; align-items: center; gap: 6px;',
            '  padding: 10px 14px; border-radius: 999px; border: 1px solid var(--border);',
            '  background: var(--surface); color: var(--navy);',
            '  box-shadow: var(--shadow-lg); cursor: pointer;',
            '  font-size: 13px; font-weight: 700; line-height: 1;',
            '  transition: transform .15s ease, box-shadow .15s ease;',
            '}',
            '#gemaPrefsFab:hover { transform: translateY(-2px); border-color: var(--primary); }',
            '#gemaPrefsPanel {',
            '  position: fixed; right: 18px; bottom: 68px; z-index: 9999;',
            '  width: 280px; max-width: calc(100vw - 36px);',
            '  padding: 16px; border-radius: 18px; border: 1px solid var(--border);',
            '  background: var(--surface); color: var(--text);',
            '  box-shadow: var(--shadow-lg);',
            '  font-size: 13px;',
            '  display: none;',
            '}',
            '#gemaPrefsPanel.is-open { display: block; animation: gemaFadeIn .15s ease; }',
            '@keyframes gemaFadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }',
            '.gp-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }',
            '.gp-title { font-weight: 800; font-size: 14px; color: var(--navy); }',
            '.gp-close { background: none; border: none; color: var(--text-muted); font-size: 18px; cursor: pointer; padding: 0 4px; }',
            '.gp-group { margin-bottom: 12px; }',
            '.gp-label { display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--text-muted); margin-bottom: 6px; }',
            '.gp-row { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }',
            '.gp-row-3 { grid-template-columns: repeat(3, 1fr); }',
            '.gp-row-4 { grid-template-columns: repeat(4, 1fr); }',
            '.gp-btn {',
            '  padding: 7px 6px; border-radius: 10px; border: 1px solid var(--border);',
            '  background: var(--surface-alt); color: var(--text);',
            '  font-size: 12px; font-weight: 600; cursor: pointer; transition: all .15s ease;',
            '}',
            '.gp-btn:hover { border-color: var(--primary); color: var(--primary); }',
            '.gp-btn.is-active { background: var(--primary) !important; color: #FFFFFF !important; border-color: var(--primary) !important; }',
            '#gemaFontSlider { width: 100%; accent-color: var(--primary); margin-top: 8px; cursor: pointer; }',
            '.gp-reset { width: 100%; padding: 8px; border-radius: 10px; border: 1px dashed var(--border-strong); background: transparent; color: var(--text-muted); font-size: 12px; font-weight: 600; cursor: pointer; }',
            '.gp-reset:hover { color: var(--danger); border-color: var(--danger); }',
            /* ===== Shared Custom Confirmation Popup (replaces native browser confirm()) ===== */
            '#gemaConfirmBackdrop {',
            '  position: fixed; inset: 0; z-index: 10050;',
            '  background: rgba(11, 16, 38, 0.62); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);',
            '  display: none; align-items: center; justify-content: center; padding: 16px;',
            '}',
            '#gemaConfirmBackdrop.is-open { display: flex; animation: gemaFadeIn .15s ease; }',
            '#gemaConfirmCard {',
            '  width: 100%; max-width: 430px; border-radius: 18px;',
            '  background: var(--surface); color: var(--text); border: 1px solid var(--border);',
            '  box-shadow: var(--shadow-lg); padding: 22px 22px 18px;',
            '}',
            '#gemaConfirmHead { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }',
            '#gemaConfirmIcon { width: 40px; height: 40px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; font-size: 19px; flex-shrink: 0; background: var(--primary-soft); color: var(--primary); }',
            '#gemaConfirmIcon.is-danger { background: var(--danger-soft); color: var(--danger); }',
            '#gemaConfirmIcon.is-warn { background: var(--warning-soft); color: var(--warning); }',
            '#gemaConfirmTitle { margin: 0; font-size: 16px; font-weight: 800; color: var(--navy); line-height: 1.25; }',
            '#gemaConfirmMsg { margin: 0 0 18px; font-size: 13.5px; line-height: 1.55; color: var(--text-muted); white-space: pre-line; }',
            '#gemaConfirmActions { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }',
            '#gemaConfirmCancel { padding: 8px 15px; border-radius: 10px; border: 1px solid var(--border-strong); background: var(--surface-alt); color: var(--text); font-size: 13px; font-weight: 600; cursor: pointer; }',
            '#gemaConfirmCancel:hover { border-color: var(--primary); color: var(--primary); }',
            '#gemaConfirmOk { padding: 8px 16px; border-radius: 10px; border: none; background: linear-gradient(135deg, #5B6EF5 0%, #4C5EE8 100%); color: #FFFFFF; font-size: 13px; font-weight: 700; cursor: pointer; }',
            '#gemaConfirmOk:hover { background: linear-gradient(135deg, #4C5EE8 0%, #3B4CD6 100%); }',
            '#gemaConfirmOk.is-danger { background: #DC2626 !important; color: #FFFFFF !important; }',
            '#gemaConfirmOk.is-danger:hover { background: #B91C1C !important; }',
            /* ===== Shared 5-Version Scrollable Card Changelog Modal ===== */
            '#gemaChangelogBackdrop {',
            '  position: fixed; inset: 0; z-index: 10040;',
            '  background: rgba(11, 16, 38, 0.62); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);',
            '  display: none; align-items: center; justify-content: center; padding: 16px;',
            '}',
            '#gemaChangelogBackdrop.is-open { display: flex; animation: gemaFadeIn .15s ease; }',
            '#gemaChangelogCard {',
            '  width: 100%; max-width: 600px; max-height: 82vh; display: flex; flex-direction: column;',
            '  border-radius: 18px; background: var(--surface); color: var(--text);',
            '  border: 1px solid var(--border); box-shadow: var(--shadow-lg); overflow: hidden;',
            '}',
            '#gemaChangelogHeader {',
            '  display: flex; align-items: center; justify-content: space-between; gap: 10px;',
            '  padding: 16px 20px; border-bottom: 1px solid var(--border); background: var(--surface-alt);',
            '}',
            '#gemaChangelogTitle { margin: 0; font-size: 16px; font-weight: 700; color: var(--navy); letter-spacing: -0.01em; }',
            '#gemaChangelogSub { margin: 2px 0 0; font-size: 12px; color: var(--text-muted); }',
            '#gemaChangelogBody { flex: 1 1 auto; min-height: 0; padding: 14px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }',
            '.gcl-card { flex-shrink: 0; border: 1px solid var(--border); border-radius: 13px; background: var(--surface-alt); overflow: hidden; transition: border-color .15s ease; }',
            '.gcl-card.is-open { border-color: #5B6EF5 !important; }',
            '.gcl-hdr {',
            '  width: 100%; border: none; background: transparent; color: var(--text); cursor: pointer;',
            '  padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; text-align: left;',
            '}',
            '.gcl-hdr:hover { background: rgba(91, 110, 245, 0.12); }',
            '.gcl-left { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }',
            '.gcl-ver { font-family: Consolas, monospace; font-size: 12.5px; font-weight: 700; padding: 2px 8px; border-radius: 7px; background: rgba(91, 110, 245, 0.16); color: #5B6EF5; border: 1px solid rgba(91, 110, 245, 0.35); }',
            'html[data-theme="dark"] .gcl-ver { color: #9AA7FF; background: rgba(117, 133, 255, 0.18); border-color: rgba(117, 133, 255, 0.38); }',
            '.gcl-badge-active { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--success-soft); color: var(--success); }',
            '.gcl-date { font-size: 12px; color: var(--text-muted); }',
            '.gcl-chev { font-size: 13px; color: var(--text-muted); transition: transform .15s ease; flex-shrink: 0; }',
            '.gcl-card.is-open .gcl-chev { transform: rotate(180deg); color: #5B6EF5; }',
            'html[data-theme="dark"] .gcl-card.is-open .gcl-chev { color: #9AA7FF; }',
            '.gcl-list { display: none; margin: 0; padding: 4px 18px 14px 32px; border-top: 1px solid var(--border); background: var(--surface); font-size: 13px; line-height: 1.58; color: var(--text); }',
            '.gcl-card.is-open .gcl-list { display: block; }',
            '.gcl-list li { margin-top: 6px; }',
            '#gemaChangelogFooter { padding: 12px 18px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; background: var(--surface-alt); }'
        ].join('\n');

        var styleEl = document.createElement('style');
        styleEl.id = 'gemaThemeStyles';
        styleEl.textContent = css;
        document.head.appendChild(styleEl);
    }

    function mountWidget() {
        if (document.getElementById('gemaPrefsFab')) return;

        var fab = document.createElement('button');
        fab.type = 'button';
        fab.id = 'gemaPrefsFab';
        fab.title = 'Pengaturan Tampilan, Tema & Ukuran Huruf';
        fab.setAttribute('aria-label', 'Pengaturan Tampilan');
        fab.innerHTML = '<i id="gemaFabThemeIcon" class="bi bi-sun" aria-hidden="true"></i><span>Aa</span>';

        var panel = document.createElement('div');
        panel.id = 'gemaPrefsPanel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Pengaturan Tampilan');
        panel.innerHTML = [
            '<div class="gp-head">',
            '  <span class="gp-title">Tampilan GEMA-5171</span>',
            '  <button type="button" class="gp-close" id="gemaPrefsClose" aria-label="Tutup">&times;</button>',
            '</div>',
            '<div class="gp-group">',
            '  <div class="gp-label"><span>Tema Warna</span></div>',
            '  <div class="gp-row">',
            '    <button type="button" class="gp-btn" data-pref-theme="light"><i class="bi bi-sun"></i> Terang</button>',
            '    <button type="button" class="gp-btn" data-pref-theme="dark"><i class="bi bi-moon-stars"></i> Gelap</button>',
            '  </div>',
            '</div>',
            '<div class="gp-group">',
            '  <div class="gp-label"><span>Ukuran Huruf</span><span id="gemaFontVal">100%</span></div>',
            '  <div class="gp-row gp-row-4">',
            '    <button type="button" class="gp-btn" data-pref-scale="90">Kecil</button>',
            '    <button type="button" class="gp-btn" data-pref-scale="100">Normal</button>',
            '    <button type="button" class="gp-btn" data-pref-scale="112">Besar</button>',
            '    <button type="button" class="gp-btn" data-pref-scale="124">XL</button>',
            '  </div>',
            '  <input type="range" id="gemaFontSlider" min="85" max="130" step="1" value="100" aria-label="Skala ukuran huruf">',
            '</div>',
            '<div class="gp-group">',
            '  <div class="gp-label"><span>Kerapatan</span></div>',
            '  <div class="gp-row gp-row-3">',
            '    <button type="button" class="gp-btn" data-pref-density="compact">Ringkas</button>',
            '    <button type="button" class="gp-btn" data-pref-density="normal">Normal</button>',
            '    <button type="button" class="gp-btn" data-pref-density="comfortable">Nyaman</button>',
            '  </div>',
            '</div>',
            '<div class="gp-group">',
            '  <div class="gp-label"><span>Sudut Kartu</span></div>',
            '  <div class="gp-row gp-row-3">',
            '    <button type="button" class="gp-btn" data-pref-radius="10">Tegas</button>',
            '    <button type="button" class="gp-btn" data-pref-radius="18">Normal</button>',
            '    <button type="button" class="gp-btn" data-pref-radius="24">Lembut</button>',
            '  </div>',
            '</div>',
            '<button type="button" class="gp-reset" id="gemaPrefsReset">↺ Reset ke Default</button>'
        ].join('\n');

        document.body.appendChild(fab);
        document.body.appendChild(panel);

        fab.addEventListener('click', function (e) {
            e.stopPropagation();
            panel.classList.toggle('is-open');
        });
        document.getElementById('gemaPrefsClose').addEventListener('click', function () {
            panel.classList.remove('is-open');
        });
        document.addEventListener('click', function (e) {
            if (panel.classList.contains('is-open') && !panel.contains(e.target) && e.target !== fab) {
                panel.classList.remove('is-open');
            }
        });

        panel.addEventListener('click', function (e) {
            var btn = e.target.closest('button');
            if (!btn) return;
            if (btn.hasAttribute('data-pref-theme')) {
                state.theme = btn.getAttribute('data-pref-theme');
            } else if (btn.hasAttribute('data-pref-scale')) {
                state.fontScale = Number(btn.getAttribute('data-pref-scale'));
            } else if (btn.hasAttribute('data-pref-density')) {
                state.density = btn.getAttribute('data-pref-density');
            } else if (btn.hasAttribute('data-pref-radius')) {
                state.radius = Number(btn.getAttribute('data-pref-radius'));
            } else if (btn.id === 'gemaPrefsReset') {
                state = Object.assign({}, DEFAULTS);
            } else {
                return;
            }
            savePrefs(state);
            applyPrefs(state);
        });

        document.getElementById('gemaFontSlider').addEventListener('input', function (e) {
            state.fontScale = Number(e.target.value);
            savePrefs(state);
            applyPrefs(state);
        });

        applyPrefs(state);
    }

    // Shared Promise-based custom confirmation popup (replaces browser confirm())
    window.gemaConfirm = function (opts) {
        opts = typeof opts === 'string' ? { message: opts } : (opts || {});
        return new Promise(function (resolve) {
            var bd = document.getElementById('gemaConfirmBackdrop');
            if (!bd) {
                bd = document.createElement('div');
                bd.id = 'gemaConfirmBackdrop';
                bd.setAttribute('role', 'dialog');
                bd.setAttribute('aria-modal', 'true');
                bd.innerHTML = [
                    '<div id="gemaConfirmCard">',
                    '  <div id="gemaConfirmHead">',
                    '    <span id="gemaConfirmIcon"><i class="bi bi-question-circle"></i></span>',
                    '    <h3 id="gemaConfirmTitle">Konfirmasi</h3>',
                    '  </div>',
                    '  <p id="gemaConfirmMsg"></p>',
                    '  <div id="gemaConfirmActions">',
                    '    <button type="button" id="gemaConfirmCancel">Batal</button>',
                    '    <button type="button" id="gemaConfirmOk">Ya, Lanjutkan</button>',
                    '  </div>',
                    '</div>'
                ].join('\n');
                document.body.appendChild(bd);
            }
            var iconEl = document.getElementById('gemaConfirmIcon');
            var titleEl = document.getElementById('gemaConfirmTitle');
            var msgEl = document.getElementById('gemaConfirmMsg');
            var okBtn = document.getElementById('gemaConfirmOk');
            var cancelBtn = document.getElementById('gemaConfirmCancel');

            var tone = opts.danger ? 'danger' : (opts.warn ? 'warn' : 'info');
            iconEl.className = tone === 'danger' ? 'is-danger' : (tone === 'warn' ? 'is-warn' : '');
            iconEl.innerHTML = tone === 'danger'
                ? '<i class="bi bi-trash3"></i>'
                : (tone === 'warn' ? '<i class="bi bi-exclamation-triangle"></i>' : '<i class="bi bi-check2-circle"></i>');
            titleEl.textContent = opts.title || (tone === 'danger' ? 'Konfirmasi Hapus' : 'Konfirmasi Tindakan');
            msgEl.textContent = opts.message || 'Apakah Anda yakin ingin melanjutkan?';
            okBtn.textContent = opts.confirmText || (tone === 'danger' ? 'Ya, Hapus' : 'Ya, Lanjutkan');
            okBtn.className = tone === 'danger' ? 'is-danger' : '';
            cancelBtn.textContent = opts.cancelText || 'Batal';

            function cleanup(result) {
                bd.classList.remove('is-open');
                okBtn.removeEventListener('click', onOk);
                cancelBtn.removeEventListener('click', onCancel);
                bd.removeEventListener('click', onBackdrop);
                document.removeEventListener('keydown', onEsc);
                resolve(result);
            }
            function onOk() { cleanup(true); }
            function onCancel() { cleanup(false); }
            function onBackdrop(e) { if (e.target === bd) cleanup(false); }
            function onEsc(e) { if (e.key === 'Escape') cleanup(false); }

            okBtn.addEventListener('click', onOk);
            cancelBtn.addEventListener('click', onCancel);
            bd.addEventListener('click', onBackdrop);
            document.addEventListener('keydown', onEsc);
            bd.classList.add('is-open');
            okBtn.focus();
        });
    };

    // Shared 5-version card-based scrollable Changelog modal (User & Admin)
    function splitChangelogLines(rawNotes) {
        var s = String(rawNotes || '').trim();
        if (!s) return [];
        var parts = s.split(/\r?\n|•/).map(function (x) { return x.trim(); }).filter(Boolean);
        if (parts.length <= 1) {
            parts = s.split(/\.\s+(?=[A-Z0-9])/).map(function (x) {
                return x.trim().replace(/\.$/, '') + '.';
            }).filter(Boolean);
        }
        return parts;
    }

    function filterUserChangelogLines(items) {
        var techOnlyRe = /github pages|github actions|riwayat_versi|app_config|master_wilkerstat|readme\.md|versions\.md|commit|webhook|folder drive|deduplikasi|akses admin|akun admin|ganti password|\badmin\b|superadmin|dopost|sheet\s|html\)|role operator|checklist akses|impor massal/i;
        var filtered = items.filter(function (txt) { return !techOnlyRe.test(txt); });
        return filtered.length ? filtered : items;
    }

    function fmtIndoDateShort(raw) {
        var s = String(raw || '').trim();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
        var m = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        var p = s.split('-');
        return Number(p[2]) + ' ' + m[Number(p[1]) - 1] + ' ' + p[0];
    }

    window.openGemaChangelogModal = function (opts) {
        opts = opts || {};
        var isAdmin = Boolean(opts.isAdmin);
        var versions = Array.isArray(opts.versions) ? opts.versions.slice(0, 5) : [];

        var bd = document.getElementById('gemaChangelogBackdrop');
        if (!bd) {
            bd = document.createElement('div');
            bd.id = 'gemaChangelogBackdrop';
            bd.setAttribute('role', 'dialog');
            bd.setAttribute('aria-modal', 'true');
            bd.innerHTML = [
                '<div id="gemaChangelogCard">',
                '  <div id="gemaChangelogHeader">',
                '    <div><h3 id="gemaChangelogTitle">Riwayat Pembaruan</h3><p id="gemaChangelogSub">Klik kartu versi untuk melihat daftar perubahan</p></div>',
                '    <button type="button" id="gemaChangelogX" class="gp-close" aria-label="Tutup">&times;</button>',
                '  </div>',
                '  <div id="gemaChangelogBody"></div>',
                '  <div id="gemaChangelogFooter"><button type="button" id="gemaChangelogCloseBtn" class="gp-btn">Tutup</button></div>',
                '</div>'
            ].join('\n');
            document.body.appendChild(bd);

            var closeFn = function () { bd.classList.remove('is-open'); };
            document.getElementById('gemaChangelogX').addEventListener('click', closeFn);
            document.getElementById('gemaChangelogCloseBtn').addEventListener('click', closeFn);
            bd.addEventListener('click', function (e) { if (e.target === bd) closeFn(); });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && bd.classList.contains('is-open')) closeFn();
            });
        }

        document.getElementById('gemaChangelogTitle').textContent = opts.title || 'Riwayat Pembaruan (5 Versi Terakhir)';
        document.getElementById('gemaChangelogSub').textContent = isAdmin
            ? 'Menampilkan hingga 5 rilis terakhir (klik kartu untuk membuka detail)'
            : 'Pembaruan yang dirasakan pengguna pada 5 versi terakhir (klik kartu)';

        var body = document.getElementById('gemaChangelogBody');
        body.innerHTML = '';

        if (!versions.length) {
            var empty = document.createElement('p');
            empty.style.margin = '12px 0';
            empty.style.color = 'var(--text-muted)';
            empty.textContent = 'Belum ada riwayat pembaruan.';
            body.appendChild(empty);
        } else {
            versions.forEach(function (v, idx) {
                var card = document.createElement('div');
                card.className = 'gcl-card' + (idx === 0 ? ' is-open' : '');

                var hdr = document.createElement('button');
                hdr.type = 'button';
                hdr.className = 'gcl-hdr';
                hdr.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');

                var left = document.createElement('div');
                left.className = 'gcl-left';
                var verSpan = document.createElement('span');
                verSpan.className = 'gcl-ver';
                verSpan.textContent = 'v' + String(v.version || '-').replace(/^v/i, '');
                left.appendChild(verSpan);

                if (idx === 0) {
                    var activePill = document.createElement('span');
                    activePill.className = 'gcl-badge-active';
                    activePill.textContent = 'Terbaru';
                    left.appendChild(activePill);
                }
                if (v.releaseDate || v.updatedAt) {
                    var dateSpan = document.createElement('span');
                    dateSpan.className = 'gcl-date';
                    dateSpan.textContent = fmtIndoDateShort(v.releaseDate || v.updatedAt);
                    left.appendChild(dateSpan);
                }

                var chev = document.createElement('i');
                chev.className = 'bi bi-chevron-down gcl-chev';
                hdr.appendChild(left);
                hdr.appendChild(chev);

                var ul = document.createElement('ul');
                ul.className = 'gcl-list';
                var lines = splitChangelogLines(v.notes || v.perubahan || '');
                if (!isAdmin) lines = filterUserChangelogLines(lines);
                if (!lines.length) {
                    var li0 = document.createElement('li');
                    li0.textContent = 'Tidak ada catatan perubahan tambahan.';
                    ul.appendChild(li0);
                } else {
                    lines.forEach(function (txt) {
                        var li = document.createElement('li');
                        li.textContent = txt;
                        ul.appendChild(li);
                    });
                }

                hdr.addEventListener('click', function () {
                    var willOpen = !card.classList.contains('is-open');
                    // Accordion 1-per-1: tutup kartu lain agar rapi & fokus
                    body.querySelectorAll('.gcl-card').forEach(function (other) {
                        other.classList.remove('is-open');
                        var oh = other.querySelector('.gcl-hdr');
                        if (oh) oh.setAttribute('aria-expanded', 'false');
                    });
                    if (willOpen) {
                        card.classList.add('is-open');
                        hdr.setAttribute('aria-expanded', 'true');
                        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                });

                card.appendChild(hdr);
                card.appendChild(ul);
                body.appendChild(card);
            });
        }

        bd.classList.add('is-open');
    };

    // Apply immediately in <head> to prevent theme flash
    injectStyles();
    applyPrefs(state);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountWidget);
    } else {
        mountWidget();
    }
})();
