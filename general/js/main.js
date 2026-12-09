/* ==========================================================================
   Main Interface Logic
   Language switching, mobile menu, scroll reveal, mockup demo,
   brief builder, contact channels, modal and toasts.
   ========================================================================== */

(function () {
    'use strict';

    /* ===== Header contacts =====
       Single source of truth for the contact links in the header and contact section.
       Replace the three values below with real details.
       Links are generated automatically:
         - email    -> mailto:
         - telegram -> https://t.me/<username>  ("@" is optional)
         - whatsapp -> https://wa.me/<digits>   (spaces, + and dashes are safe) */
    var CONTACTS = {
        email: 'your-email@example.com',
        telegram: '@your_telegram',
        whatsapp: '+34XXXXXXXXX'
    };

    var CONTACT_ICONS = {
        email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path></svg>',
        telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"></path><path d="M22 2 15 22l-4-9-9-4 20-7z"></path></svg>',
        whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 21l2.1-5.3A8.5 8.5 0 1 1 21 11.5z"></path></svg>'
    };

    var i18n = window.PortfolioI18n;
    var currentLang = 'ru';
    var lastBrief = null;
    var mockupState = 'idle';
    var lastFocusedElement = null;
    var toastTimer = null;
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
       Broadcast & init
       ========================================================================== */

    function cacheDom() {
        dom.langButtons = document.querySelectorAll('.lang-btn');
        dom.menuToggle = document.getElementById('menu-toggle');
        dom.mobileDrawer = document.getElementById('mobile-drawer');
        dom.headerContacts = document.getElementById('header-contacts');
        dom.runMockupBtn = document.getElementById('run-mockup-btn');
        dom.mockupOutput = document.getElementById('mockup-output');
        dom.mockupOutputText = document.getElementById('mockup-output-text');
        dom.demoButton = document.getElementById('open-trainer-demo');
        dom.briefForm = document.getElementById('brief-form');
        dom.nameInput = document.getElementById('client-name');
        dom.serviceSelect = document.getElementById('service-type');
        dom.goalInput = document.getElementById('project-goal');
        dom.goalError = document.getElementById('goal-error');
        dom.resetBriefBtn = document.getElementById('reset-brief-btn');
        dom.briefPreview = document.getElementById('brief-preview');
        dom.briefPreviewText = document.getElementById('brief-preview-text');
        dom.copyPreviewBtn = document.getElementById('copy-preview-btn');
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
        initMockup();
        initServiceButtons();
        initProjectTiles();
        initLogoHome();
        initLogoTypewriter();
        initBriefForm();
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

        var initial = (saved === 'en' || saved === 'ru')
            ? saved
            : (document.documentElement.lang === 'en' ? 'en' : 'ru');

        applyLanguage(initial, false);

        Array.prototype.forEach.call(dom.langButtons, function (button) {
            button.addEventListener('click', function () {
                var lang = button.getAttribute('data-lang');
                if (lang && lang !== currentLang) applyLanguage(lang, true);
            });
        });
    }

    function applyLanguage(lang, persist) {
        currentLang = lang === 'en' ? 'en' : 'ru';
        document.documentElement.setAttribute('lang', currentLang);

        if (persist) {
            try {
                localStorage.setItem('portfolio_lang', currentLang);
            } catch (error) {
                /* Ignore storage access errors in restricted environments */
            }
        }

        document.title = t('meta.title');
        var metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) metaDescription.setAttribute('content', t('meta.description'));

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
        updateMockupText();
        renderHeaderContacts();
        renderContactLinks();

        if (window.PortfolioProjects) {
            window.PortfolioProjects.render(currentLang);
        }

        if (lastBrief) renderBriefPreview(lastBrief);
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
       Python snippet mockup
       ========================================================================== */

    function initMockup() {
        if (!dom.runMockupBtn) return;

        dom.runMockupBtn.addEventListener('click', function () {
            if (mockupState === 'running') return;

            mockupState = 'running';
            dom.runMockupBtn.disabled = true;
            if (dom.mockupOutput) dom.mockupOutput.classList.remove('is-success');
            if (dom.mockupOutputText) dom.mockupOutputText.textContent = t('showcase.running');

            window.setTimeout(function () {
                mockupState = 'success';
                dom.runMockupBtn.disabled = false;
                if (dom.mockupOutputText) dom.mockupOutputText.textContent = t('mockup.result');
                if (dom.mockupOutput) dom.mockupOutput.classList.add('is-success');
            }, 450);
        });
    }

    function updateMockupText() {
        if (!dom.mockupOutputText) return;

        if (mockupState === 'success') {
            dom.mockupOutputText.textContent = t('mockup.result');
        } else if (mockupState === 'running') {
            dom.mockupOutputText.textContent = t('showcase.running');
        } else {
            dom.mockupOutputText.textContent = t('showcase.outputDefault');
        }

        if (dom.mockupOutput) {
            dom.mockupOutput.classList.toggle('is-success', mockupState === 'success');
        }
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
       Placeholder tiles (href="#") stay inert until a real link is pasted in.
       ========================================================================== */

    function initProjectTiles() {
        document.querySelectorAll('.project-tile[href="#"]').forEach(function (tile) {
            tile.addEventListener('click', function (event) {
                event.preventDefault();
            });
        });

        document.querySelectorAll('.portfolio-mini-grid a[href="#"]').forEach(function (link) {
            link.addEventListener('click', function (event) {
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
       Brief builder
       ========================================================================== */

    function initBriefForm() {
        if (!dom.briefForm) return;

        dom.briefForm.addEventListener('submit', function (event) {
            event.preventDefault();

            var goal = dom.goalInput ? dom.goalInput.value.trim() : '';
            if (goal.length < 10) {
                showFormError(t('contact.form.errorGoal'));
                if (dom.goalInput) dom.goalInput.focus();
                return;
            }

            clearFormError();

            lastBrief = {
                name: dom.nameInput ? dom.nameInput.value.trim() : '',
                serviceLabel: dom.serviceSelect && dom.serviceSelect.selectedIndex >= 0
                    ? dom.serviceSelect.options[dom.serviceSelect.selectedIndex].textContent.trim()
                    : '',
                goal: goal
            };

            renderBriefPreview(lastBrief);

            copyText(buildBriefText(lastBrief)).then(function (copied) {
                showToast(copied ? t('toast.copied') : t('toast.copyFailed'));
            });
        });

        if (dom.resetBriefBtn) {
            dom.resetBriefBtn.addEventListener('click', function () {
                dom.briefForm.reset();
                lastBrief = null;
                clearFormError();

                if (dom.briefPreview) dom.briefPreview.hidden = true;
                if (dom.briefPreviewText) dom.briefPreviewText.textContent = '';
            });
        }

        if (dom.copyPreviewBtn) {
            dom.copyPreviewBtn.addEventListener('click', function () {
                if (!lastBrief) return;

                copyText(buildBriefText(lastBrief)).then(function (copied) {
                    showToast(copied ? t('toast.copied') : t('toast.copyFailed'));
                });
            });
        }
    }

    function buildBriefText(data) {
        return [
            t('brief.title'),
            '',
            t('brief.name') + ': ' + (data.name || t('brief.empty')),
            t('brief.service') + ': ' + data.serviceLabel,
            t('brief.goal') + ': ' + data.goal
        ].join('\n');
    }

    function renderBriefPreview(data) {
        if (!dom.briefPreview || !dom.briefPreviewText) return;
        dom.briefPreviewText.textContent = buildBriefText(data);
        dom.briefPreview.hidden = false;
    }

    function showFormError(message) {
        if (!dom.goalError) return;
        dom.goalError.textContent = message;
        dom.goalError.hidden = false;
    }

    function clearFormError() {
        if (!dom.goalError) return;
        dom.goalError.textContent = '';
        dom.goalError.hidden = true;
    }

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
        var telegram = String(CONTACTS.telegram || '').trim();
        var telegramTarget = telegram.replace(/^@/, '');
        var whatsapp = String(CONTACTS.whatsapp || '').trim();
        var whatsappDigits = whatsapp.replace(/[^\d]/g, '');
        var whatsappTarget = whatsappDigits.length >= 8 ? whatsappDigits : whatsapp.replace(/^\+/, '');

        return [
            { key: 'email', label: labels.email, value: email, href: 'mailto:' + email, external: false },
            { key: 'telegram', label: labels.telegram, value: telegram, href: 'https://t.me/' + telegramTarget, external: true },
            { key: 'whatsapp', label: labels.whatsapp, value: whatsapp, href: 'https://wa.me/' + whatsappTarget, external: true }
        ];
    }

    function renderHeaderContacts() {
        if (!dom.headerContacts) return;

        dom.headerContacts.innerHTML = '';

        contactItems({
            email: t('header.email'),
            telegram: t('header.telegram'),
            whatsapp: t('header.whatsapp')
        }).forEach(function (item) {
            if (!item.value) return;

            var link = document.createElement('a');
            link.className = 'header-contact header-contact--' + item.key;
            link.href = item.href;
            link.setAttribute('aria-label', item.label + ': ' + item.value);

            if (item.external) {
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }

            var icon = document.createElement('span');
            icon.className = 'header-contact__icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.innerHTML = CONTACT_ICONS[item.key] || '';

            var value = document.createElement('span');
            value.className = 'header-contact__value';
            value.textContent = item.value;

            link.appendChild(icon);
            link.appendChild(value);
            dom.headerContacts.appendChild(link);
        });
    }

    function renderContactLinks() {
        if (!dom.contactLinks) return;

        dom.contactLinks.innerHTML = '';

        contactItems({
            email: t('contact.links.email'),
            telegram: t('contact.links.telegram'),
            whatsapp: t('contact.links.whatsapp')
        }).forEach(function (item) {
            if (!item.value) return;

            var link = document.createElement('a');
            link.className = 'contact-card contact-card--' + item.key;
            link.href = item.href;
            link.setAttribute('aria-label', item.label + ': ' + item.value);

            if (item.external) {
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }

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

            var arrow = document.createElement('span');
            arrow.className = 'contact-card__arrow';
            arrow.setAttribute('aria-hidden', 'true');
            arrow.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>';

            text.appendChild(label);
            text.appendChild(value);
            link.appendChild(icon);
            link.appendChild(text);
            link.appendChild(arrow);
            dom.contactLinks.appendChild(link);
        });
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

        if (dom.demoButton) dom.demoButton.addEventListener('click', openTrainerDemo);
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
       Interactive trainer mockup (opened from the showcase banner)
       ========================================================================== */

    function openTrainerDemo() {
        var wrapper = document.createElement('div');
        wrapper.className = 'demo-trainer';
        wrapper.innerHTML =
            '<p class="demo-trainer__desc">' + escapeHtml(t('demo.desc')) + '</p>' +
            '<div class="demo-trainer__fields">' +
                '<div class="form-field">' +
                    '<label class="form-label" for="demo-age">' + escapeHtml(t('demo.age')) + '</label>' +
                    '<input class="form-input" id="demo-age" type="number" min="0" max="120" step="1" ' +
                    'inputmode="numeric" value="45">' +
                '</div>' +
                '<div class="form-field">' +
                    '<label class="form-label" for="demo-ticket">' + escapeHtml(t('demo.ticket')) + '</label>' +
                    '<select class="form-input" id="demo-ticket">' +
                        '<option value="yes">' + escapeHtml(t('demo.ticketYes')) + '</option>' +
                        '<option value="no">' + escapeHtml(t('demo.ticketNo')) + '</option>' +
                    '</select>' +
                '</div>' +
            '</div>' +
            '<div class="mockup-output is-success">' +
                '<span class="mockup-output__prompt">&gt;&gt;&gt;</span>' +
                '<span class="mockup-output__text" id="demo-output-text"></span>' +
            '</div>';

        openModal(t('demo.title'), wrapper);

        var ageInput = wrapper.querySelector('#demo-age');
        var ticketSelect = wrapper.querySelector('#demo-ticket');
        var output = wrapper.querySelector('#demo-output-text');

        function updateDemoOutput() {
            var age = parseInt(ageInput.value, 10);
            var hasTicket = ticketSelect.value === 'yes';
            var granted = !isNaN(age) && age >= 18 && hasTicket;
            output.textContent = granted ? t('demo.granted') : t('demo.denied');
        }

        ageInput.addEventListener('input', updateDemoOutput);
        ticketSelect.addEventListener('change', updateDemoOutput);
        updateDemoOutput();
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
