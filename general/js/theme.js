/* ==========================================================================
   Theme Switching (Light / Dark)
   - Light is always the default for a first visit
   - The user choice is persisted in localStorage
   - No system (prefers-color-scheme) detection: the site never follows it
   - Adds a short transition class so colours change smoothly
   ========================================================================== */

(function () {
    'use strict';

    var STORAGE_KEY = 'portfolio_theme';
    var TRANSITION_CLASS = 'theme-transitioning';
    var root = document.documentElement;
    var button = document.getElementById('theme-toggle');
    var transitionTimer = null;

    function currentTheme() {
        return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function readSavedTheme() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            return (saved === 'light' || saved === 'dark') ? saved : null;
        } catch (error) {
            return null;
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            /* Storage may be unavailable in private or restricted contexts */
        }
    }

    function syncButton(theme) {
        if (!button) return;
        button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }

    function applyTheme(theme, animate) {
        if (animate) {
            root.classList.add(TRANSITION_CLASS);
            window.clearTimeout(transitionTimer);
            transitionTimer = window.setTimeout(function () {
                root.classList.remove(TRANSITION_CLASS);
            }, 340);
        }

        root.setAttribute('data-theme', theme);
        syncButton(theme);

        var themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.setAttribute('content', theme === 'dark' ? '#0e1015' : '#ffffff');
        }
    }

    if (button) {
        button.addEventListener('click', function () {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            saveTheme(next);
            applyTheme(next, true);
        });
    }

    /* Light is the default. Only an explicit saved choice can restore dark. */
    applyTheme(readSavedTheme() || 'light', false);
})();
