/* ==========================================================================
   Projects Catalog
   All projects live in the PROJECTS array below. The catalog grid, counter
   and empty state are rendered automatically — no manual HTML needed.
   ========================================================================== */

(function () {
    'use strict';

    /* ===================== PROJECT DATA =====================
       Add a new project by pushing an object into this array:

       {
           id: 'unique-id',
           title: 'Project name',
           descriptionRu: 'Краткое описание проекта',
           descriptionEn: 'Short project description',
           image: 'assets/images/project-name.jpg',   // optional
           technologies: ['HTML5', 'CSS3', 'JavaScript'],
           url: 'https://example.com'                 // optional
       }

       The array is intentionally empty: no demo entries that could be
       mistaken for real client work.
       ======================================================= */

    var PROJECTS = [];

    var PLACEHOLDER_IMAGE = 'assets/images/project-placeholder.svg';
    var currentLang = 'ru';

    function t(key) {
        var i18n = window.PortfolioI18n;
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

    function projectDescription(project) {
        if (currentLang === 'en') {
            return project.descriptionEn || project.descriptionRu || '';
        }
        return project.descriptionRu || project.descriptionEn || '';
    }

    function countLabel(total) {
        if (total === 0) return t('projects.countNone');

        if (currentLang === 'ru') {
            var mod10 = total % 10;
            var mod100 = total % 100;

            if (mod10 === 1 && mod100 !== 11) {
                return t('projects.countOne').replace('{n}', total);
            }
            if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
                return t('projects.countFew').replace('{n}', total);
            }
            return t('projects.countMany').replace('{n}', total);
        }

        return t(total === 1 ? 'projects.countOne' : 'projects.countMany').replace('{n}', total);
    }

    function techMarkup(project) {
        if (!Array.isArray(project.technologies) || !project.technologies.length) return '';

        return '<div class="project-card__tech">' + project.technologies.map(function (item) {
            return '<span class="project-card__tag">' + escapeHtml(item) + '</span>';
        }).join('') + '</div>';
    }

    function cardMarkup(project) {
        var title = escapeHtml(project.title || '');
        var image = project.image ? escapeHtml(project.image) : PLACEHOLDER_IMAGE;
        var description = escapeHtml(projectDescription(project));
        var actions = '';

        if (project.url) {
            actions += '<a class="project-card__btn project-card__btn--primary" href="' + escapeHtml(project.url) +
                '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t('projects.visit')) + '</a>';
        }

        actions += '<button type="button" class="project-card__btn" data-project-id="' +
            escapeHtml(project.id) + '">' + escapeHtml(t('projects.view')) + '</button>';

        return '<div class="project-card__media">' +
                '<img class="project-card__img" src="' + image + '" alt="' + title +
                '" loading="lazy" decoding="async" draggable="false" width="640" height="400">' +
            '</div>' +
            '<div class="project-card__body">' +
                '<h3 class="project-card__title">' + title + '</h3>' +
                '<p class="project-card__desc">' + description + '</p>' +
                techMarkup(project) +
                '<div class="project-card__actions">' + actions + '</div>' +
            '</div>';
    }

    function emptyStateMarkup() {
        return '<div class="projects-empty">' +
                '<div class="projects-empty__content">' +
                    '<div class="projects-empty__icon" aria-hidden="true">' +
                        '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" ' +
                        'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
                            '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>' +
                        '</svg>' +
                    '</div>' +
                    '<div>' +
                        '<h4 class="projects-empty__title">' + escapeHtml(t('projects.empty.title')) + '</h4>' +
                        '<p class="projects-empty__desc">' + escapeHtml(t('projects.empty.desc')) + '</p>' +
                    '</div>' +
                '</div>' +
                '<a href="#contact" class="btn btn-secondary">' + escapeHtml(t('projects.empty.cta')) + '</a>' +
            '</div>';
    }

    function render(lang) {
        currentLang = lang === 'en' ? 'en' : 'ru';

        var grid = document.getElementById('projects-grid');
        var badge = document.getElementById('projects-count-badge');
        if (!grid) return;

        if (badge) badge.textContent = countLabel(PROJECTS.length);

        if (!PROJECTS.length) {
            grid.innerHTML = emptyStateMarkup();
            return;
        }

        grid.innerHTML = '';
        var fragment = document.createDocumentFragment();

        PROJECTS.forEach(function (project) {
            var card = document.createElement('article');
            card.className = 'project-card';
            card.innerHTML = cardMarkup(project);
            fragment.appendChild(card);
        });

        grid.appendChild(fragment);
    }

    function openProjectDetails(project) {
        var description = escapeHtml(projectDescription(project));
        var image = project.image ? escapeHtml(project.image) : PLACEHOLDER_IMAGE;
        var content = '<img class="modal-project-img" src="' + image + '" alt="' +
                escapeHtml(project.title || '') + '">' +
            '<p class="modal-project-desc">' + description + '</p>' +
            techMarkup(project) +
            (project.url
                ? '<a class="btn btn-primary" href="' + escapeHtml(project.url) +
                  '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t('projects.visit')) + '</a>'
                : '');

        if (window.PortfolioUI && typeof window.PortfolioUI.openModal === 'function') {
            window.PortfolioUI.openModal(project.title || '', content);
        } else if (project.url) {
            window.open(project.url, '_blank', 'noopener');
        }
    }

    function initCatalogInteractions() {
        var grid = document.getElementById('projects-grid');
        if (!grid) return;

        grid.addEventListener('click', function (event) {
            var trigger = event.target.closest('[data-project-id]');
            if (!trigger) return;

            var id = trigger.getAttribute('data-project-id');
            var project = PROJECTS.filter(function (item) { return item.id === id; })[0];
            if (project) openProjectDetails(project);
        });
    }

    document.addEventListener('DOMContentLoaded', initCatalogInteractions);

    window.PortfolioProjects = {
        projects: PROJECTS,
        render: render
    };
})();
