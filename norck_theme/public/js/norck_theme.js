// Norck Theme Switcher
(function() {
    const THEMES = {"norck-dark": "Norck Dark", "norck-light": "Norck Light", "ocean-blue": "Ocean Blue", "charcoal": "Charcoal", "forest-green": "Forest Green", "corporate-red": "Corporate Red"};
    const DEFAULT_THEME = 'norck-dark';
    const STORAGE_KEY = 'norck_selected_theme';

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-norck-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);
        if (window._norckSelect) window._norckSelect.value = theme;
    }

    function buildSwitcher() {
        if (document.getElementById('norck-theme-switcher')) return;
        const wrap = document.createElement('div');
        wrap.id = 'norck-theme-switcher';
        const lbl = document.createElement('label');
        lbl.textContent = '🎨 Theme';
        const sel = document.createElement('select');
        window._norckSelect = sel;
        Object.entries(THEMES).forEach(([key, label]) => {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = label;
            sel.appendChild(opt);
        });
        sel.value = localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
        sel.addEventListener('change', e => applyTheme(e.target.value));
        wrap.appendChild(lbl);
        wrap.appendChild(sel);
        document.body.appendChild(wrap);
    }

    // Apply saved theme immediately
    const saved = localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
    applyTheme(saved);

    // Build UI after page load
    frappe.after_ajax(() => {
        setTimeout(buildSwitcher, 500);
    });
})();
