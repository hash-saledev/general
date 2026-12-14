/* ==========================================================================
   Main Interface Logic
   Language switching (RU / EN / AR), mobile menu, scroll reveal,
   contact channels (Email / Telegram / Zoom), modal and toasts.
   ========================================================================== */

(function () {
    'use strict';

    /* ===== Contact channels =====
       Single source of truth for the contact links in the header and the
       contact section. Zoom is a lookup by email, not a profile link. */
    var CONTACTS = {
        email: 'vlad.devops.admin@gmail.com',
        telegram: 'human_root',
        zoomEmail: 'vlad.devops.admin@gmail.com'
    };

    var CONTACT_ICONS = {
        email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>',
        telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"></path><path d="M22 2 15 22l-4-9-9-4 20-7z"></path></svg>',
        zoom: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 7.75A2.75 2.75 0 0 1 6.75 5h6.5A2.75 2.75 0 0 1 16 7.75v8.5A2.75 2.75 0 0 1 13.25 19h-6.5A2.75 2.75 0 0 1 4 16.25v-8.5z"/><path d="M17.4 10.55 21 8.4c.45-.26 1-.04 1 .5v6.2c0 .54-.55.76-1 .5l-3.6-2.15v-2.9z"/></svg>'
    };

    var ZOOM_ICON_SMALL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>';

    var i18n = window.PortfolioI18n;
    var currentLang = 'ru';
    var lastFocusedElement = null;
    var toastTimer = null;
    var zoomPopover = null;
    var zoomTrigger = null;
    var dom = {};

    function t(key) {
        return i18n ? i18n.t(key, currentLang) : key;
    }

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function prefersReducedMotion() {
        return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    /* ==========================================================================
       Init
       ========================================================================== */

    function cacheDom() {
        dom.langButtons = document.querySelectorAll('.lang-btn');
        dom.menuToggle = document.getElementById('menu-toggle');
        dom.mobileDrawer = document.getElementById('mobile-drawer');
        dom.headerContacts = document.getElementById('header-contacts');
        dom.contactLinks = document.getElementById('contact-links');
        dom.modalBackdrop = document.getElementById('app-modal');
        dom.modalDialog = dom.modalBackdrop ? dom.modalBackdrop.querySelector('.modal-dialog') : null;
        dom.modalTitle = document.getElementById('modal-title');
        dom.modalBody = document.getElementById('modal-body');
        dom.modalClose = document.getElementById('modal-close');
        dom.toast = document.getElementById('app-toast');
    }

    function init() {
        cacheDom();
        initModal();
        initMobileMenu();
        initLanguage();
        initReveal();
        initActiveNav();
        initServiceButtons();
        initProjectTiles();
        initLogoHome();
        initLogoTypewriter();
    }

    document.addEventListener('DOMContentLoaded', init);

    /* ==========================================================================
       Language
       ========================================================================== */

    function initLanguage() {
        var saved = null;
        try {
            saved = localStorage.getItem('portfolio_lang');
        } catch (error) {
            saved = null;
        }

        var initial = (saved === 'en' || saved === 'ar') ? saved : 'ru';
        applyLanguage(initial, false);

        Array.prototype.forEach.call(dom.langButtons, function (button) {
            button.addEventListener('click', function () {
                var lang = button.getAttribute('data-lang');
                if (lang && lang !== currentLang) applyLanguage(lang, true);
            });
        });
    }

    function applyLanguage(lang, persist) {
        currentLang = (lang === 'en' || lang === 'ar') ? lang : 'ru';

        document.documentElement.setAttribute('lang', currentLang);
        document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

        if (persist) {
            try {
                localStorage.setItem('portfolio_lang', currentLang);
            } catch (error) {
                /* Ignore storage access errors in restricted environments */
            }
        }

        document.title = t('meta.title');
        setMeta('name="description"', t('meta.description'));
        setMeta('property="og:title"', t('meta.title'));
        setMeta('property="og:description"', t('meta.description'));
        setMeta('name="twitter:title"', t('meta.title'));
        setMeta('name="twitter:description"', t('meta.description'));
        setMeta('property="og:locale"', currentLang === 'ar' ? 'ar_AE' : (currentLang === 'en' ? 'en_US' : 'ru_RU'));

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            element.textContent = t(element.getAttribute('data-i18n'));
        });

        document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
            element.innerHTML = t(element.getAttribute('data-i18n-html'));
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
            element.setAttribute('aria-label', t(element.getAttribute('data-i18n-aria')));
        });

        document.querySelectorAll('[data-i18n-alt]').forEach(function (element) {
            element.setAttribute('alt', t(element.getAttribute('data-i18n-alt')));
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
            element.setAttribute('placeholder', t(element.getAttribute('data-i18n-placeholder')));
        });

        Array.prototype.forEach.call(dom.langButtons, function (button) {
            var active = button.getAttribute('data-lang') === currentLang;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        updateMenuLabel();
        renderHeaderContacts();
        renderContactLinks();

        if (zoomPopover && !zoomPopover.hidden) closeZoomPopover(false);

        if (window.PortfolioProjects) {
            window.PortfolioProjects.render(currentLang);
        }
    }

    function setMeta(attributeSelector, value) {
        var element = document.querySelector('meta[' + attributeSelector + ']');
        if (element) element.setAttribute('content', value);
    }

    /* ==========================================================================
       Mobile navigation
       ========================================================================== */

    function initMobileMenu() {
        if (!dom.menuToggle || !dom.mobileDrawer) return;

        dom.menuToggle.addEventListener('click', function () {
            setMenuOpen(dom.mobileDrawer.hidden);
        });

        dom.mobileDrawer.addEventListener('click', function (event) {
            if (event.target.closest('a')) setMenuOpen(false);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !dom.mobileDrawer.hidden) {
                setMenuOpen(false);
                dom.menuToggle.focus();
            }
        });

        var desktopQuery = window.matchMedia('(min-width: 861px)');
        var onDesktopChange = function (event) {
            if (event.matches) setMenuOpen(false);
        };

        if (typeof desktopQuery.addEventListener === 'function') {
            desktopQuery.addEventListener('change', onDesktopChange);
        } else if (typeof desktopQuery.addListener === 'function') {
            desktopQuery.addListener(onDesktopChange);
        }
    }

    function setMenuOpen(open) {
        if (!dom.mobileDrawer) return;

        dom.mobileDrawer.hidden = !open;
        dom.menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        updateMenuLabel();

        if (open) {
            var firstLink = dom.mobileDrawer.querySelector('a');
            if (firstLink) firstLink.focus();
        }
    }

    function updateMenuLabel() {
        if (!dom.menuToggle) return;
        var open = dom.menuToggle.getAttribute('aria-expanded') === 'true';
        dom.menuToggle.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menuOpen'));
    }

    /* ==========================================================================
       Scroll reveal & active navigation
       ========================================================================== */

    function initReveal() {
        var elements = document.querySelectorAll('.reveal');

        if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
            Array.prototype.forEach.call(elements, function (element) {
                element.classList.add('is-visible');
            });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        Array.prototype.forEach.call(elements, function (element) {
            observer.observe(element);
        });
    }

    function initActiveNav() {
        if (!('IntersectionObserver' in window)) return;

        var sections = ['projects', 'services', 'process', 'contact']
            .map(function (id) { return document.getElementById(id); })
            .filter(Boolean);

        var links = {};
        document.querySelectorAll('.nav-link').forEach(function (link) {
            var id = (link.getAttribute('href') || '').replace('#', '');
            if (id) links[id] = link;
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                document.querySelectorAll('.nav-link.is-active').forEach(function (activeLink) {
                    activeLink.classList.remove('is-active');
                });

                var link = links[entry.target.id];
                if (link) link.classList.add('is-active');
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    /* ==========================================================================
       Service cards -> jump to contacts
       ========================================================================== */

    function initServiceButtons() {
        document.querySelectorAll('[data-service-key]').forEach(function (button) {
            button.addEventListener('click', function () {
                var contact = document.getElementById('contact');
                if (!contact) return;

                contact.scrollIntoView({
                    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                    block: 'start'
                });
            });
        });
    }

    /* ==========================================================================
       Project tiles
       Placeholder links (href="#") stay inert until a real link is pasted in.
       ========================================================================== */

    function initProjectTiles() {
        document.querySelectorAll('.project-tile__shot[href="#"]').forEach(function (tile) {
            tile.addEventListener('click', function (event) {
                event.preventDefault();
            });
        });
    }

    /* ==========================================================================
       Logo -> home
       ========================================================================== */

    function initLogoHome() {
        var logo = document.querySelector('.logo-box');
        if (!logo) return;
        logo.addEventListener('click', function (event) {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
            try {
                history.replaceState(null, '', '#top');
            } catch (error) {
                /* Ignore history errors in restricted environments */
            }
        });
    }

    /* ==========================================================================
       Logo typewriter — reveals the logo letters one by one on load.
       ========================================================================== */

    function initLogoTypewriter() {
        var chars = document.querySelectorAll('.logo-box .logo-char');
        if (!chars.length) return;

        if (prefersReducedMotion()) {
            Array.prototype.forEach.call(chars, function (char) {
                char.classList.add('is-visible');
            });
            return;
        }

        var delay = 50;
        Array.prototype.forEach.call(chars, function (char, index) {
            window.setTimeout(function () {
                char.classList.add('is-visible');
            }, index * delay);
        });
    }

    /* ==========================================================================
       Copy helpers
       ========================================================================== */

    function copyText(text) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            return navigator.clipboard.writeText(text).then(function () {
                return true;
            }).catch(function () {
                return fallbackCopy(text);
            });
        }

        return Promise.resolve(fallbackCopy(text));
    }

    function fallbackCopy(text) {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-1000px';
        document.body.appendChild(textarea);
        textarea.select();

        var copied = false;
        try {
            copied = document.execCommand('copy');
        } catch (error) {
            copied = false;
        }

        document.body.removeChild(textarea);
        return copied;
    }

    /* ==========================================================================
       Contact channels
       ========================================================================== */

    function contactItems(labels) {
        var email = String(CONTACTS.email || '').trim();
        var telegram = String(CONTACTS.telegram || '').trim().replace(/^@/, '');

        return [
            {
                key: 'email',
                kind: 'link',
                label: labels.email,
                value: email,
                href: 'mailto:' + email,
                external: false
            },
            {
                key: 'telegram',
                kind: 'link',
                label: labels.telegram,
                value: '@' + telegram,
                href: 'https://t.me/' + telegram,
                external: true
            },
            {
                key: 'zoom',
                kind: 'action',
                label: labels.zoom,
                value: String(CONTACTS.zoomEmail || '').trim()
            }
        ];
    }

    function contactLabels() {
        return {
            email: t('header.email'),
            telegram: t('header.telegram'),
            zoom: t('header.zoom')
        };
    }

    function renderHeaderContacts() {
        if (!dom.headerContacts) return;

        dom.headerContacts.innerHTML = '';

        contactItems(contactLabels()).forEach(function (item) {
            if (!item.value) return;

            var element;

            if (item.kind === 'action') {
                element = document.createElement('button');
                element.type = 'button';
                element.setAttribute('aria-haspopup', 'dialog');
                element.setAttribute('aria-expanded', 'false');
                element.addEventListener('click', function () {
                    toggleZoomPopover(element);
                });
            } else {
                element = document.createElement('a');
                element.href = item.href;
                if (item.external) {
                    element.target = '_blank';
                    element.rel = 'noopener noreferrer';
                }
            }

            element.className = 'header-contact header-contact--' + item.key;
            element.setAttribute('aria-label', item.label + ': ' + item.value);

            var icon = document.createElement('span');
            icon.className = 'header-contact__icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.innerHTML = CONTACT_ICONS[item.key] || '';

            var value = document.createElement('span');
            value.className = 'header-contact__value';
            value.textContent = item.value;
            value.setAttribute('dir', 'ltr');

            element.appendChild(icon);
            element.appendChild(value);
            dom.headerContacts.appendChild(element);
        });
    }

    function renderContactLinks() {
        if (!dom.contactLinks) return;

        dom.contactLinks.innerHTML = '';

        contactItems({
            email: t('contact.links.email'),
            telegram: t('contact.links.telegram'),
            zoom: t('contact.links.zoom')
        }).forEach(function (item) {
            if (!item.value) return;

            var element;

            if (item.kind === 'action') {
                element = document.createElement('button');
                element.type = 'button';
                element.setAttribute('aria-haspopup', 'dialog');
                element.setAttribute('aria-expanded', 'false');
                element.addEventListener('click', function () {
                    toggleZoomPopover(element);
                });
            } else {
                element = document.createElement('a');
                element.href = item.href;
                if (item.external) {
                    element.target = '_blank';
                    element.rel = 'noopener noreferrer';
                }
            }

            element.className = 'contact-card contact-card--' + item.key;
            element.setAttribute('aria-label', item.label + ': ' + item.value);

            var icon = document.createElement('span');
            icon.className = 'contact-card__icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.innerHTML = CONTACT_ICONS[item.key] || '';

            var text = document.createElement('span');
            text.className = 'contact-card__text';

            var label = document.createElement('span');
            label.className = 'contact-card__label';
            label.textContent = item.label;

            var value = document.createElement('span');
            value.className = 'contact-card__value';
            value.textContent = item.value;
            value.setAttribute('dir', 'ltr');

            var arrow = document.createElement('span');
            arrow.className = 'contact-card__arrow';
            arrow.setAttribute('aria-hidden', 'true');
            arrow.innerHTML = ZOOM_ICON_SMALL;

            text.appendChild(label);
            text.appendChild(value);
            element.appendChild(icon);
            element.appendChild(text);
            element.appendChild(arrow);
            dom.contactLinks.appendChild(element);
        });
    }

    /* ==========================================================================
       Zoom tip (popover) — a small, keyboard accessible panel with the email.
       Zoom has no public profile URL here, so the email is the only target.
       ========================================================================== */

    function ensureZoomPopover() {
        if (zoomPopover) return zoomPopover;

        zoomPopover = document.createElement('div');
        zoomPopover.className = 'zoom-popover';
        zoomPopover.id = 'zoom-popover';
        zoomPopover.setAttribute('role', 'dialog');
        zoomPopover.setAttribute('aria-modal', 'false');
        zoomPopover.hidden = true;
        document.body.appendChild(zoomPopover);

        zoomPopover.addEventListener('click', function (event) {
            var copyButton = event.target.closest('[data-zoom-copy]');
            if (copyButton) {
                copyText(CONTACTS.zoomEmail).then(function (copied) {
                    showToast(copied ? t('toast.copied') : t('toast.copyFailed'));
                });
                return;
            }

            if (event.target.closest('[data-zoom-close]')) {
                closeZoomPopover(true);
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && zoomPopover && !zoomPopover.hidden) {
                event.preventDefault();
                closeZoomPopover(true);
            }
        });

        document.addEventListener('click', function (event) {
            if (!zoomPopover || zoomPopover.hidden) return;
            if (zoomPopover.contains(event.target)) return;
            if (zoomTrigger && zoomTrigger.contains(event.target)) return;
            closeZoomPopover(false);
        });

        window.addEventListener('resize', function () {
            if (zoomPopover && !zoomPopover.hidden) closeZoomPopover(false);
        });

        return zoomPopover;
    }

    function fillZoomPopover() {
        var popover = ensureZoomPopover();
        var email = CONTACTS.zoomEmail;

        popover.innerHTML =
            '<p class="zoom-popover__title" id="zoom-popover-title">' + escapeHtml(t('zoom.hint')) + '</p>' +
            '<p class="zoom-popover__email" dir="ltr">' + escapeHtml(email) + '</p>' +
            '<div class="zoom-popover__actions">' +
                '<button type="button" class="zoom-popover__btn zoom-popover__btn--primary" data-zoom-copy>' +
                    escapeHtml(t('zoom.copy')) +
                '</button>' +
                '<button type="button" class="zoom-popover__btn" data-zoom-close aria-label="' +
                    escapeHtml(t('zoom.close')) + '">' +
                    escapeHtml(t('zoom.close')) +
                '</button>' +
            '</div>';

        popover.setAttribute('aria-labelledby', 'zoom-popover-title');
    }

    function toggleZoomPopover(trigger) {
        if (zoomPopover && !zoomPopover.hidden && zoomTrigger === trigger) {
            closeZoomPopover(true);
            return;
        }

        openZoomPopover(trigger);
    }

    function openZoomPopover(trigger) {
        fillZoomPopover();
        zoomTrigger = trigger;
        trigger.setAttribute('aria-expanded', 'true');

        zoomPopover.hidden = false;
        positionZoomPopover(trigger);

        var copyButton = zoomPopover.querySelector('[data-zoom-copy]');
        if (copyButton) copyButton.focus();
    }

    function closeZoomPopover(returnFocus) {
        if (!zoomPopover || zoomPopover.hidden) return;

        zoomPopover.hidden = true;

        if (zoomTrigger) {
            zoomTrigger.setAttribute('aria-expanded', 'false');
            if (returnFocus) zoomTrigger.focus();
            zoomTrigger = null;
        }
    }

    function positionZoomPopover(trigger) {
        var rect = trigger.getBoundingClientRect();
        var margin = 12;
        var width = Math.min(320, window.innerWidth - margin * 2);

        zoomPopover.style.width = width + 'px';

        var left = rect.left + (rect.width - width) / 2;
        left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));

        var top = rect.bottom + 8;
        zoomPopover.style.left = left + 'px';
        zoomPopover.style.top = top + 'px';

        var height = zoomPopover.offsetHeight;
        if (top + height > window.innerHeight - margin) {
            top = Math.max(margin, rect.top - height - 8);
        }

        zoomPopover.style.top = top + 'px';
    }

    /* ==========================================================================
       Modal
       ========================================================================== */

    function initModal() {
        if (!dom.modalBackdrop) return;

        if (dom.modalClose) dom.modalClose.addEventListener('click', closeModal);

        dom.modalBackdrop.addEventListener('click', function (event) {
            if (event.target === dom.modalBackdrop) closeModal();
        });

        document.addEventListener('keydown', function (event) {
            if (dom.modalBackdrop.hidden) return;

            if (event.key === 'Escape') {
                event.preventDefault();
                closeModal();
            } else if (event.key === 'Tab') {
                trapFocus(event);
            }
        });
    }

    function openModal(title, content) {
        if (!dom.modalBackdrop) return;

        dom.modalTitle.textContent = title;
        dom.modalBody.innerHTML = '';

        if (typeof content === 'string') {
            dom.modalBody.innerHTML = content;
        } else if (content instanceof Node) {
            dom.modalBody.appendChild(content);
        }

        lastFocusedElement = document.activeElement;
        dom.modalBackdrop.hidden = false;
        document.body.style.overflow = 'hidden';
        if (dom.modalDialog) dom.modalDialog.focus();
    }

    function closeModal() {
        if (!dom.modalBackdrop || dom.modalBackdrop.hidden) return;

        dom.modalBackdrop.hidden = true;
        dom.modalBody.innerHTML = '';
        document.body.style.overflow = '';

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
        lastFocusedElement = null;
    }

    function trapFocus(event) {
        if (!dom.modalDialog) return;

        var focusable = dom.modalDialog.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), ' +
            'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    /* ==========================================================================
       Toast
       ========================================================================== */

    function showToast(message) {
        if (!dom.toast) return;

        dom.toast.textContent = message;
        dom.toast.hidden = false;

        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(function () {
            dom.toast.hidden = true;
        }, 3200);
    }

    /* Shared helpers for other modules (projects catalog) */
    window.PortfolioUI = {
        openModal: openModal,
        closeModal: closeModal,
        showToast: showToast
    };
})();
