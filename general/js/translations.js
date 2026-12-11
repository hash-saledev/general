/* ==========================================================================
   Centralized Translations (RU / EN)
   Every interface string lives here. Element text is applied through
   data-i18n, data-i18n-html, data-i18n-aria and data-i18n-placeholder.
   ========================================================================== */

(function () {
    'use strict';

    var TRANSLATIONS = {
        ru: {
            meta: {
                title: 'DEV.PORTFOLIO — Веб-разработчик',
                description: 'Коммерческое портфолио веб-разработчика: создание адаптивных сайтов, лендингов и веб-приложений на чистом HTML5, CSS3 и современном JavaScript.'
            },

            a11y: {
                skipToContent: 'Перейти к основному содержанию',
                logoHome: 'DEV.PORTFOLIO — На главную',
                mainNav: 'Основная навигация',
                langGroup: 'Выбор языка',
                themeToggle: 'Переключить тему оформления',
                menuOpen: 'Открыть меню',
                menuClose: 'Закрыть меню',
                mobileNav: 'Мобильная навигация',
                contactsBar: 'Контактные данные',
                featuresRow: 'Ключевые качества разработки',
                codeMockup: 'Предпросмотр кода Python Trainer',
                modalClose: 'Закрыть окно',
                techStack: 'Используемые технологии'
            },

            nav: {
                about: 'Обо мне',
                projects: 'Проекты',
                services: 'Услуги',
                benefits: 'Преимущества',
                process: 'Процесс',
                contact: 'Контакты'
            },

            header: {
                email: 'Email',
                telegram: 'Telegram',
                whatsapp: 'WhatsApp'
            },

            hero: {
                badge: 'Веб-разработка под ключ',
                title: 'Я автоматизирую рутину и создаю <strong>цифровые решения</strong>, <br>которые освобождают ваше время для бизнеса',
                subtitle: 'Создаю цифровые решения для бизнеса: сайты и веб-продукты, презентацию товаров с помощью 3D-моделирования, интерактивные интерфейсы и инструменты для повышения узнаваемости бренда.',
                ctaSecondary: 'Смотреть проекты',
                visualAlt: 'Иллюстрация: скульптурная голова с низкополигональной половиной и инструментами скульптора'
            },

            features: {
                responsive: { strong: 'Адаптивные', sub: 'под все устройства' },
                product3d: { strong: '3D визуализация продуктов' },
                brand: { strong: 'Цифровая узнаваемость бренда' },
                turnkey: { strong: 'Готовые', sub: 'решения под ключ' },
                process: { strong: 'Оптимизация ежедневных процессов', sub: 'для бизнеса' },
                aiAgents: { strong: 'Внедрение ИИ, ИИ-агентов' },
                dataAI: { strong: 'Интеллектуальная ИИ работа с оптимизацией базы данных / клиентов', sub: 'маркетинговое решение' },
                support: { strong: 'Поддержка проекта', sub: 'после запуска и развитие' }
            },

            about: {
                eyebrow: 'О подходе',
                title: 'Разработка с фокусом на качество и результат',
                lead: 'Я создаю веб-сайты и интерфейсы, в которых чистый код сочетается с продуманным пользовательским опытом. Каждый проект строится вокруг задач клиента: понятная структура, высокая скорость загрузки и безупречная работа на любом экране.',
                pillResponsive: 'Адаптивная вёрстка',
                card1: {
                    label: 'Архитектура',
                    title: 'Без лишних зависимостей',
                    desc: 'Сайты создаются на нативных веб-технологиях: никаких тяжёлых библиотек, мгновенный отклик интерфейса и лёгкая поддержка кода в будущем.'
                },
                card2: {
                    label: 'Прозрачность',
                    title: 'Понятные этапы работы',
                    desc: 'От обсуждения идеи и согласования визуальной концепции до тестирования на разных устройствах и аккуратной передачи готового проекта.'
                }
            },

            projects: {
                eyebrow: 'Портфолио',
                title: 'Мои проекты',
                subtitle: 'Сайты и веб-продукты, которые я сделал: от лендингов до приложений с автоматизацией.',
                preview: 'Открыть проект в новой вкладке',
                tiles: {
                    landing: {
                        title: 'Лендинг',
                        desc: 'Одностраничный сайт под запуск продукта или услуги: структура, акценты и быстрый старт.'
                    },
                    corporate: {
                        title: 'Корпоративный сайт',
                        desc: 'Многостраничный сайт компании: услуги, кейсы и понятная навигация для клиентов.'
                    },
                    webapp: {
                        title: 'Веб-приложение',
                        desc: 'Интерактивный интерфейс с личным кабинетом, данными и автоматизацией процессов. Образовательные веб-приложения, интерактивные обучающие платформы, онлайн-тренажёры, цифровые образовательные решения.'
                    },
                    ai: {
                        title: 'AI-решение',
                        desc: 'ИИ-агент или интеграция ИИ в бизнес-процессы: помощники, обработка заявок, аналитика.'
                    }
,
                    store: {
                        title: 'Интернет-магазин',
                        desc: 'Каталог, корзина и приём заказов: удобный магазин с адаптивной вёрсткой и понятной логикой покупки.'
                    },
                    portfolio: {
                        title: 'Портфолио / личный бренд',
                        desc: 'Сайт-визитка или портфолио специалиста и студии: проекты, навыки и контакты в одном месте.'
                    },
                    bot: {
                        title: 'Telegram-бот / автоматизация',
                        desc: 'Чат-бот или автоматизация общения в Telegram: ответы, приём заявок и интеграция с сервисами.'
                    },
                    dashboard: {
                        title: 'Дашборд / аналитика',
                        desc: 'Панель управления с графиками, метриками и данными для контроля бизнес-процессов.'
                    }                },
                catalogTitle: 'Каталог выполненных сайтов',
                countNone: 'Проектов пока нет',
                countOne: '{n} проект',
                countFew: '{n} проекта',
                countMany: '{n} проектов',
                empty: {
                    title: 'Каталог пополняется',
                    desc: 'Здесь появятся выполненные работы со ссылками на готовые сайты.',
                    cta: 'Обсудить проект'
                },
                view: 'Подробнее',
                visit: 'Открыть сайт'
            },

            showcase: {
                tag: 'Интерактивный макет',
                title: 'Python Trainer',
                desc: 'Интерактивный тренажер для изучения Python с подсветкой синтаксиса и умными отступами прямо в браузере.',
                btnDemo: 'Интерактивный просмотр',
                btnOrder: 'Заказать похожий проект',
                runCode: 'Запустить',
                codeAccessGranted: '"Вход открыт"',
                codeAccessDenied: '"Вход закрыт"',
                outputDefault: 'Нажмите «Запустить», чтобы увидеть результат',
                running: 'Выполняется…'
            },

            mockup: {
                result: 'Вход открыт'
            },

            demo: {
                title: 'Интерактивный макет Python Trainer',
                desc: 'Компактная версия интерактивного тренажёра: измените возраст или наличие билета — условие выполнится и покажет результат.',
                age: 'Возраст',
                ticket: 'Билет',
                ticketYes: 'Есть',
                ticketNo: 'Нет',
                granted: 'Вход открыт',
                denied: 'Вход закрыт'
            },

            services: {
                eyebrow: 'Услуги',
                title: 'Чем я могу помочь вашему бизнесу',
                subtitle: 'Подбираю оптимальный формат сайта под вашу задачу — от лаконичного одностраничника до структурированного сайта компании.',
                orderBtn: 'Обсудить услугу',
                items: {
                    scratch: {
                        title: 'Разработка сайтов с нуля',
                        desc: 'Полный цикл создания веб-интерфейса: продуманная структура, индивидуальный визуальный стиль, чистая вёрстка и интерактивность.'
                    },
                    card: {
                        title: 'Поддержка и развитие веб-проектов',
                        desc: 'Техническое сопровождение, оптимизация производительности, обновление функциональности и внедрение новых решений для стабильной и эффективной работы вашего сайта.'
                    },
                    landing: {
                        title: 'Лендинги',
                        desc: 'Конверсионные посадочные страницы под продукт, услугу или запуск с чёткими акцентами, понятными призывами к действию и быстрой загрузкой.'
                    },
                    business: {
                        title: 'Интеллектуальные решения, базы данных и автоматизация',
                        desc: 'Разработка и интеграция баз данных, внедрение инструментов искусственного интеллекта и автоматизация бизнес-процессов.'
                    },
                    corporate: {
                        title: 'Корпоративные решения для вашего бизнеса',
                        desc: 'Разработка современных корпоративных веб-сайтов, которые формируют профессиональный имидж компании, представляют ваши услуги и продукты, помогают привлекать клиентов и выстраивать доверие к вашему бизнесу.'
                    },
                    redesign: {
                        title: 'AI — искусственный интеллект',
                        desc: 'AI Agent — ИИ-агент. Внедряем современные технологии искусственного интеллекта в веб-продукты и бизнес-процессы. Создаём интеллектуальных помощников, автоматизируем задачи и разрабатываем AI-решения.'
                    }
                }
            },

            benefits: {
                eyebrow: 'Преимущества',
                title: 'Почему стоит работать со мной',
                subtitle: 'Внимание к каждой детали интерфейса и бережное отношение к задачам вашего проекта.',
                items: {
                    individual: {
                        title: 'Индивидуальный подход',
                        desc: 'Дизайн и структура проектируются под конкретную цель бизнеса, а не собираются по обезличенному шаблону.'
                    },
                    design: {
                        title: 'Современный дизайн',
                        desc: 'Чистая типографика, сбалансированная композиция, мягкие акценты и визуальная лёгкость в светлой и тёмной темах.'
                    },
                    responsive: {
                        title: 'Адаптация под все устройства',
                        desc: 'Интерфейс одинаково удобно читается и работает на широких мониторах, ноутбуках, планшетах и смартфонах.'
                    },
                    usability: {
                        title: 'Удобство использования',
                        desc: 'Понятная навигация, логичный порядок блоков и доступность элементов помогают посетителю быстро найти нужное и оставить заявку.'
                    },
                    detail: {
                        title: 'Внимание к деталям',
                        desc: 'Выверенные отступы, плавные состояния наведения, аккуратные микроанимации и предсказуемое поведение всех кнопок и ссылок.'
                    },
                    support: {
                        title: 'Поддержка после разработки',
                        desc: 'Помощь с обновлениями контента, добавлением новых блоков и развитием сайта, если это предусмотрено договорённостями по проекту.'
                    }
                }
            },

            process: {
                eyebrow: 'Этапы сотрудничества',
                title: 'Процесс работы',
                subtitle: 'Последовательный и предсказуемый путь от первой идеи до готового сайта.',
                steps: {
                    step1: {
                        title: 'Обсуждение задачи',
                        desc: 'Изучаем цели продукта или сайта, целевую аудиторию, необходимый состав разделов и желаемые акценты.'
                    },
                    step2: {
                        title: 'Разработка индивидуального продукта или сайта',
                        desc: 'Внедряем новейшие ИИ-решения, используем оптимизацию клиентской базы, интегрируем с другими продуктами.'
                    },
                    step3: {
                        title: 'Тестирование и готовый проект',
                        desc: 'Тестируем проект, показываем его вам, утверждаем, объясняем все просто и передаем все права вам. При договоренности можем заниматься поддержкой проекта.'
                    }
                }
            },

            contact: {
                eyebrow: 'Связаться',
                title: 'Готовы обсудить ваш проект?',
                lead: 'Сформируйте краткое описание задачи с помощью формы — готовый текст брифа можно скопировать в один клик и отправить удобным для вас способом.',
                note: 'Соберите бриф в форме — готовый текст можно скопировать и отправить в любом удобном мессенджере или по почте.',
                links: {
                    email: 'Почта',
                    telegram: 'Telegram',
                    whatsapp: 'WhatsApp'
                },
                form: {
                    nameLabel: 'Как к вам обращаться',
                    namePlaceholder: 'Имя или название компании',
                    serviceLabel: 'Тип проекта',
                    goalLabel: 'Кратко о задаче',
                    goalPlaceholder: 'Опишите цель сайта, желаемые разделы или примеры, которые вам нравятся...',
                    submitBtn: 'Сформировать и скопировать бриф',
                    resetBtn: 'Очистить',
                    previewTitle: 'Готовый текст заявки',
                    copyAgain: 'Скопировать ещё раз',
                    errorGoal: 'Пожалуйста, опишите задачу хотя бы в 10 символах.'
                }
            },

            brief: {
                title: 'Заявка на разработку сайта',
                name: 'Имя',
                service: 'Тип проекта',
                goal: 'Задача',
                empty: 'не указано'
            },

            toast: {
                copied: 'Бриф скопирован в буфер обмена',
                copyFailed: 'Не удалось скопировать автоматически — текст выделен ниже',
                serviceAdded: 'Услуга добавлена в форму — опишите задачу'
            },

            footer: {
                copy: '© 2024–2026 DEV.PORTFOLIO. Сделано с любовью к чистому коду.',
                top: 'Наверх ↑'
            }
        },

        en: {
            meta: {
                title: 'DEV.PORTFOLIO — Web Developer',
                description: 'Commercial portfolio of a web developer: responsive websites, landing pages and web apps built with clean HTML5, CSS3 and modern JavaScript.'
            },

            a11y: {
                skipToContent: 'Skip to main content',
                logoHome: 'DEV.PORTFOLIO — Back to top',
                mainNav: 'Main navigation',
                langGroup: 'Language selection',
                themeToggle: 'Switch colour theme',
                menuOpen: 'Open menu',
                menuClose: 'Close menu',
                mobileNav: 'Mobile navigation',
                contactsBar: 'Contact details',
                featuresRow: 'Core development qualities',
                codeMockup: 'Python Trainer code preview',
                modalClose: 'Close dialog',
                techStack: 'Technologies used'
            },

            nav: {
                about: 'About',
                projects: 'Projects',
                services: 'Services',
                benefits: 'Why me',
                process: 'Process',
                contact: 'Contact'
            },

            header: {
                email: 'Email',
                telegram: 'Telegram',
                whatsapp: 'WhatsApp'
            },

            hero: {
                badge: 'End-to-end web development',
                title: 'I automate routine work and build <strong>digital solutions</strong> <br>that free up your time for business',
                subtitle: 'I create digital solutions for business: websites and web products, product presentation through 3D modelling, interactive interfaces and tools that strengthen brand recognition.',
                ctaSecondary: 'View projects',
                visualAlt: 'Illustration: a classical sculpted head, half of it low-poly, surrounded by sculptor’s tools'
            },

            features: {
                responsive: { strong: 'Responsive', sub: 'on every device' },
                product3d: { strong: '3D product visualization' },
                brand: { strong: 'Digital brand awareness' },
                turnkey: { strong: 'Turnkey', sub: 'ready-made solutions' },
                process: { strong: 'Daily process optimization', sub: 'for business' },
                aiAgents: { strong: 'AI adoption & AI agents' },
                dataAI: { strong: 'Intelligent AI-driven database / customer optimization', sub: 'marketing solution' },
                support: { strong: 'Project support', sub: 'after launch and growth' }
            },

            about: {
                eyebrow: 'Approach',
                title: 'Development focused on quality and results',
                lead: 'I build websites and interfaces where clean code meets a thoughtful user experience. Every project is shaped around the client’s goals: a clear structure, fast loading and flawless performance on any screen.',
                pillResponsive: 'Responsive layout',
                card1: {
                    label: 'Architecture',
                    title: 'No unnecessary dependencies',
                    desc: 'Sites are built with native web technologies: no heavy libraries, instant interface response and code that stays easy to maintain.'
                },
                card2: {
                    label: 'Transparency',
                    title: 'A clear process',
                    desc: 'From discussing the idea and agreeing on the visual concept to testing across devices and handing over the finished project.'
                }
            },

            projects: {
                eyebrow: 'Portfolio',
                title: 'My projects',
                subtitle: 'Websites and web products I have built: from landing pages to apps with automation.',
                preview: 'Open project in a new tab',
                tiles: {
                    landing: {
                        title: 'Landing page',
                        desc: 'A one-page site for launching a product or service: structure, clear accents and a fast start.'
                    },
                    corporate: {
                        title: 'Corporate website',
                        desc: 'A multi-page company site: services, case studies and clear navigation for clients.'
                    },
                    webapp: {
                        title: 'Web application',
                        desc: 'An interactive interface with a personal account, data and process automation. Educational web apps, interactive learning platforms, online simulators, digital educational solutions.'
                    },
                    ai: {
                        title: 'AI solution',
                        desc: 'An AI agent or AI integration into business processes: assistants, request handling, analytics.'
                    },
                    store: {
                        title: 'Online store',
                        desc: 'A catalog, cart and order flow: a convenient store with a responsive layout and clear purchase logic.'
                    },
                    portfolio: {
                        title: 'Portfolio / personal brand',
                        desc: 'A business card or portfolio site: projects, skills and contacts in one place.'
                    },
                    bot: {
                        title: 'Telegram bot / automation',
                        desc: 'A chatbot or communication automation in Telegram: replies, lead capture and service integrations.'
                    },
                    dashboard: {
                        title: 'Dashboard / analytics',
                        desc: 'A control panel with charts, metrics and data to monitor business processes.'
                    }
,
                    store: {
                        title: 'Online store',
                        desc: 'A catalog, cart and order flow: a convenient store with a responsive layout and clear purchase logic.'
                    },
                    portfolio: {
                        title: 'Portfolio / personal brand',
                        desc: 'A business card or portfolio site: projects, skills and contacts in one place.'
                    },
                    bot: {
                        title: 'Telegram bot / automation',
                        desc: 'A chatbot or communication automation in Telegram: replies, lead capture and service integrations.'
                    },
                    dashboard: {
                        title: 'Dashboard / analytics',
                        desc: 'A control panel with charts, metrics and data to monitor business processes.'
                    }                },
                catalogTitle: 'Completed website catalog',
                countNone: 'No projects yet',
                countOne: '{n} project',
                countFew: '{n} projects',
                countMany: '{n} projects',
                empty: {
                    title: 'New work is on the way',
                    desc: 'Completed projects with links to live websites will appear here.',
                    cta: 'Discuss a project'
                },
                view: 'Details',
                visit: 'Visit site'
            },

            showcase: {
                tag: 'Interactive mockup',
                title: 'Python Trainer',
                desc: 'An interactive trainer for learning Python with syntax highlighting and smart indentation right in the browser.',
                btnDemo: 'Interactive preview',
                btnOrder: 'Order a similar project',
                runCode: 'Run',
                codeAccessGranted: '"Access granted"',
                codeAccessDenied: '"Access denied"',
                outputDefault: 'Press “Run” to see the result',
                running: 'Running…'
            },

            mockup: {
                result: 'Access granted'
            },

            demo: {
                title: 'Python Trainer interactive mockup',
                desc: 'A compact version of the interactive trainer: change the age or the ticket state and the condition will run and show the result.',
                age: 'Age',
                ticket: 'Ticket',
                ticketYes: 'Yes',
                ticketNo: 'No',
                granted: 'Access granted',
                denied: 'Access denied'
            },

            services: {
                eyebrow: 'Services',
                title: 'How I can help your business',
                subtitle: 'I choose the right format for your task — from a concise one-pager to a structured company website.',
                orderBtn: 'Discuss this service',
                items: {
                    scratch: {
                        title: 'Website development from scratch',
                        desc: 'Full-cycle interface creation: a considered structure, an individual visual style, clean markup and interactivity.'
                    },
                    card: {
                        title: 'Support and growth for web projects',
                        desc: 'Technical maintenance, performance optimization, feature updates and new solutions for stable and efficient operation of your website.'
                    },
                    landing: {
                        title: 'Landing pages',
                        desc: 'Conversion-focused pages for a product, service or launch, with clear accents, obvious calls to action and fast loading.'
                    },
                    business: {
                        title: 'Intelligent solutions, databases and automation',
                        desc: 'Development and integration of databases, implementation of artificial intelligence tools and automation of business processes.'
                    },
                    corporate: {
                        title: 'Corporate solutions for your business',
                        desc: 'Modern corporate websites that shape a professional company image, present your services and products, help attract clients and build trust in your business.'
                    },
                    redesign: {
                        title: 'AI — artificial intelligence',
                        desc: 'AI Agent — an AI agent. We bring modern artificial intelligence technologies into web products and business processes. We build intelligent assistants, automate tasks and develop AI solutions.'
                    }
                }
            },

            benefits: {
                eyebrow: 'Advantages',
                title: 'Why work with me',
                subtitle: 'Attention to every interface detail and care for the goals of your project.',
                items: {
                    individual: {
                        title: 'An individual approach',
                        desc: 'Design and structure are shaped around a specific business goal rather than assembled from an impersonal template.'
                    },
                    design: {
                        title: 'Modern design',
                        desc: 'Clean typography, balanced composition, soft accents and visual lightness in both light and dark themes.'
                    },
                    responsive: {
                        title: 'Adapted to every device',
                        desc: 'The interface is equally comfortable to read and use on wide monitors, laptops, tablets and smartphones.'
                    },
                    usability: {
                        title: 'Ease of use',
                        desc: 'Clear navigation, a logical block order and accessible elements help visitors find what they need and get in touch quickly.'
                    },
                    detail: {
                        title: 'Attention to detail',
                        desc: 'Careful spacing, smooth hover states, tidy micro-animations and predictable behaviour for every button and link.'
                    },
                    support: {
                        title: 'Support after launch',
                        desc: 'Help with content updates, new blocks and site growth when this is part of the project agreement.'
                    }
                }
            },

            process: {
                eyebrow: 'How we work',
                title: 'Work process',
                subtitle: 'A consistent, predictable path from the first idea to a finished website.',
                steps: {
                    step1: {
                        title: 'Discussing the task',
                        desc: 'We study the goals of the product or website, the target audience, the required set of sections and the accents you want.'
                    },
                    step2: {
                        title: 'Building a custom product or website',
                        desc: 'We implement the latest AI solutions, optimise the client base and integrate with other products.'
                    },
                    step3: {
                        title: 'Testing and a finished project',
                        desc: 'We test the project, show it to you, get approval, explain everything simply and transfer all rights to you. By agreement, we can continue supporting the project.'
                    }
                }
            },

            contact: {
                eyebrow: 'Contact',
                title: 'Ready to discuss your project?',
                lead: 'Describe your task with the form — the finished brief can be copied in one click and sent whichever way suits you.',
                note: 'Build your brief in the form — the finished text can be copied and sent through any messenger or email you prefer.',
                links: {
                    email: 'Email',
                    telegram: 'Telegram',
                    whatsapp: 'WhatsApp'
                },
                form: {
                    nameLabel: 'Your name',
                    namePlaceholder: 'Name or company',
                    serviceLabel: 'Project type',
                    goalLabel: 'About the task',
                    goalPlaceholder: 'Describe the site’s goal, the sections you need or examples you like...',
                    submitBtn: 'Build and copy the brief',
                    resetBtn: 'Clear',
                    previewTitle: 'Your request text',
                    copyAgain: 'Copy again',
                    errorGoal: 'Please describe the task in at least 10 characters.'
                }
            },

            brief: {
                title: 'Website project brief',
                name: 'Name',
                service: 'Project type',
                goal: 'Task',
                empty: 'not specified'
            },

            toast: {
                copied: 'Brief copied to clipboard',
                copyFailed: 'Automatic copying failed — the text is selected below',
                serviceAdded: 'Service added to the form — describe your task'
            },

            footer: {
                copy: '© 2024–2026 DEV.PORTFOLIO. Built with care for clean code.',
                top: 'Back to top ↑'
            }
        }
    };

    function resolve(dictionary, key) {
        return key.split('.').reduce(function (accumulator, part) {
            return (accumulator && typeof accumulator === 'object') ? accumulator[part] : undefined;
        }, dictionary);
    }

    function translate(key, lang) {
        var primary = TRANSLATIONS[lang] || TRANSLATIONS.ru;
        var value = resolve(primary, key);
        if (value === undefined) value = resolve(TRANSLATIONS.ru, key);
        return value === undefined ? key : value;
    }

    window.PortfolioI18n = {
        translations: TRANSLATIONS,
        languages: ['ru', 'en'],
        t: translate
    };
})();
