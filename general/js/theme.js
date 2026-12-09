/* ==========================================================================
   Theme Switching (Light / Dark)
   - Persists the choice in localStorage
   - Falls back to prefers-color-scheme until the user chooses explicitly
   - Adds a short transition class so colours change smoothly
   ========================================================================== */

(function () {
    'use strict';

    var STORAGE_KEY = 'portfolio_theme';
    var TRANSITION_CLASS = 'theme-transitioning';
    var root = document.documentElement;
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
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
    }

    if (button) {
        button.addEventListener('click', function () {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            saveTheme(next);
            applyTheme(next, true);
        });
    }

    if (media) {
        var onSystemThemeChange = function (event) {
            if (!readSavedTheme()) {
                applyTheme(event.matches ? 'dark' : 'light', true);
            }
        };

        if (typeof media.addEventListener === 'function') {
            media.addEventListener('change', onSystemThemeChange);
        } else if (typeof media.addListener === 'function') {
            media.addListener(onSystemThemeChange);
        }
    }

    /* The inline script in <head> already picked the initial theme; keep the
       button state in sync with it. */
    applyTheme(currentTheme(), false);
})();
