/* ==========================================================================
   Centralized Translations (RU / EN / AR)
   Every interface string lives here. Element text is applied through
   data-i18n, data-i18n-html, data-i18n-aria, data-i18n-alt and
   data-i18n-placeholder.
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
                modalClose: 'Закрыть окно',
                techStack: 'Используемые технологии'
            },

            nav: {
                projects: 'Проекты',
                services: 'Услуги',
                process: 'Процесс',
                contact: 'Контакты'
            },

            header: {
                email: 'Email',
                telegram: 'Telegram',
                zoom: 'Zoom'
            },

            zoom: {
                hint: 'Найдите меня в Zoom по email:',
                copy: 'Скопировать адрес',
                copied: 'Адрес электронной почты скопирован',
                close: 'Закрыть подсказку'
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
                    },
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
                    }
                },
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
                links: {
                    email: 'Почта',
                    telegram: 'Telegram',
                    zoom: 'Zoom'
                }
            },

            toast: {
                copied: 'Скопировано в буфер обмена',
                copyFailed: 'Не удалось скопировать автоматически — скопируйте адрес вручную'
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
                modalClose: 'Close dialog',
                techStack: 'Technologies used'
            },

            nav: {
                projects: 'Projects',
                services: 'Services',
                process: 'Process',
                contact: 'Contact'
            },

            header: {
                email: 'Email',
                telegram: 'Telegram',
                zoom: 'Zoom'
            },

            zoom: {
                hint: 'Find me on Zoom by email:',
                copy: 'Copy the address',
                copied: 'Email address copied',
                close: 'Close the tip'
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
                },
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
                links: {
                    email: 'Email',
                    telegram: 'Telegram',
                    zoom: 'Zoom'
                }
            },

            toast: {
                copied: 'Copied to clipboard',
                copyFailed: 'Automatic copying failed — copy the address manually'
            },

            footer: {
                copy: '© 2024–2026 DEV.PORTFOLIO. Built with care for clean code.',
                top: 'Back to top ↑'
            }
        },

        ar: {
            meta: {
                title: 'DEV.PORTFOLIO — مطوّر ويب',
                description: 'معرض أعمال تجاري لمطوّر ويب: إنشاء مواقع متجاوبة وصفحات هبوط وتطبيقات ويب باستخدام HTML5 وCSS3 وجافاسكريبت حديثة.'
            },

            a11y: {
                skipToContent: 'انتقل إلى المحتوى الرئيسي',
                logoHome: 'DEV.PORTFOLIO — إلى الأعلى',
                mainNav: 'القائمة الرئيسية',
                langGroup: 'اختيار اللغة',
                themeToggle: 'تبديل مظهر الألوان',
                menuOpen: 'فتح القائمة',
                menuClose: 'إغلاق القائمة',
                mobileNav: 'قائمة الجوال',
                contactsBar: 'بيانات التواصل',
                featuresRow: 'القدرات الأساسية في التطوير',
                modalClose: 'إغلاق النافذة',
                techStack: 'التقنيات المستخدمة'
            },

            nav: {
                projects: 'المشاريع',
                services: 'الخدمات',
                process: 'مراحل العمل',
                contact: 'تواصل'
            },

            header: {
                email: 'البريد الإلكتروني',
                telegram: 'تليجرام',
                zoom: 'زوم'
            },

            zoom: {
                hint: 'تجدني على Zoom عبر البريد الإلكتروني:',
                copy: 'نسخ العنوان',
                copied: 'تم نسخ البريد الإلكتروني',
                close: 'إغلاق التلميح'
            },

            hero: {
                badge: 'تطوير ويب متكامل',
                title: 'أؤتمت المهام الروتينية وأنشئ <strong>حلولاً رقمية</strong><br>توفّر وقتك لأعمالك',
                subtitle: 'أنشئ حلولاً رقمية للأعمال: مواقع ومنتجات ويب، وعرض المنتجات بنمذجة ثلاثية الأبعاد، وواجهات تفاعلية وأدوات تزيد انتشار العلامة التجارية.',
                ctaSecondary: 'عرض المشاريع',
                visualAlt: 'رسم توضيحي: رأس منحوت نصفه بتفاصيل منخفضة ومعه أدوات النحت'
            },

            features: {
                responsive: { strong: 'متجاوب', sub: 'مع كل الأجهزة' },
                product3d: { strong: 'عرض المنتجات ثلاثي الأبعاد' },
                brand: { strong: 'انتشار رقمي للعلامة التجارية' },
                turnkey: { strong: 'جاهز', sub: 'حلول متكاملة' },
                process: { strong: 'تحسين العمليات اليومية', sub: 'للأعمال' },
                aiAgents: { strong: 'تطبيق الذكاء الاصطناعي ووكلاء الذكاء' },
                dataAI: { strong: 'عمل ذكي بالذكاء الاصطناعي مع تحسين قواعد البيانات والعملاء', sub: 'حل تسويقي' },
                support: { strong: 'دعم المشروع', sub: 'بعد الإطلاق والتطوير' }
            },

            projects: {
                eyebrow: 'أعمالي',
                title: 'مشاريعي',
                subtitle: 'مواقع ومنتجات ويب أنجزتها: من صفحات الهبوط إلى التطبيقات مع الأتمتة.',
                preview: 'فتح المشروع في تبويب جديد',
                tiles: {
                    landing: {
                        title: 'صفحة هبوط',
                        desc: 'موقع من صفحة واحدة لإطلاق منتج أو خدمة: هيكل واضح وتركيز على العرض وبداية سريعة.'
                    },
                    corporate: {
                        title: 'موقع شركة',
                        desc: 'موقع متعدد الصفحات للشركة: الخدمات والحالات وانتقال واضح للعملاء.'
                    },
                    webapp: {
                        title: 'تطبيق ويب',
                        desc: 'واجهة تفاعلية مع حساب شخصي وبيانات وأتمتة للعمليات. تطبيقات تعليمية، منصات تعلّم تفاعلية، تدريبات إلكترونية وحلول رقمية تعليمية.'
                    },
                    ai: {
                        title: 'حل بالذكاء الاصطناعي',
                        desc: 'وكيل ذكاء اصطناعي أو دمج الذكاء الاصطناعي في عمليات الأعمال: مساعدون ومعالجة الطلبات وتحليلات.'
                    },
                    store: {
                        title: 'متجر إلكتروني',
                        desc: 'كتالوج وسلة وتلقّي طلبات: متجر سهل بتصميم متجاوب وتجربة شراء واضحة.'
                    },
                    portfolio: {
                        title: 'معرض أعمال أو علامة شخصية',
                        desc: 'موقع بطاقة أو معرض أعمال لمختص أو استوديو: المشاريع والمهارات وبيانات التواصل في مكان واحد.'
                    },
                    bot: {
                        title: 'بوت تليجرام أو أتمتة',
                        desc: 'بوت محادثة أو أتمتة التواصل في تليجرام: ردود وتلقّي طلبات وتكامل مع خدمات.'
                    },
                    dashboard: {
                        title: 'لوحة تحكم وتحليلات',
                        desc: 'لوحة إدارة بمخططات ومؤشرات وبيانات لمتابعة عمليات الأعمال.'
                    }
                },
                catalogTitle: 'كتالوج المواقع المنجزة',
                countNone: 'لا توجد مشاريع بعد',
                countOne: '{n} مشروع',
                countFew: '{n} مشاريع',
                countMany: '{n} مشروعاً',
                empty: {
                    title: 'الكتالوج قيد التحديث',
                    desc: 'ستظهر هنا الأعمال المنجزة مع روابط المواقع الجاهزة.',
                    cta: 'ناقش مشروعك'
                },
                view: 'التفاصيل',
                visit: 'فتح الموقع'
            },

            services: {
                eyebrow: 'الخدمات',
                title: 'كيف أساعد أعمالك',
                subtitle: 'أختار الشكل المناسب لموقعك حسب هدفك — من صفحة واحدة موجزة إلى موقع شركة منظم.',
                orderBtn: 'ناقش هذه الخدمة',
                items: {
                    scratch: {
                        title: 'تطوير مواقع من الصفر',
                        desc: 'دورة كاملة لإنشاء واجهة ويب: هيكل مدروس وأسلوب بصري خاص وتنفيذ نظيف وتفاعل.'
                    },
                    card: {
                        title: 'دعم وتطوير المشاريع الإلكترونية',
                        desc: 'صيانة تقنية وتحسين الأداء وتحديث الوظائف وإضافة حلول جديدة لضمان عمل موقعك بثبات وكفاءة.'
                    },
                    landing: {
                        title: 'صفحات الهبوط',
                        desc: 'صفحات هبوط تركّز على التحويل لمنتج أو خدمة أو إطلاق، بتركيز واضح ودعوات مباشرة للتواصل وتحميل سريع.'
                    },
                    business: {
                        title: 'حلول ذكية وقواعد بيانات وأتمتة',
                        desc: 'تطوير قواعد البيانات وربطها، وتطبيق أدوات الذكاء الاصطناعي وأتمتة عمليات الأعمال.'
                    },
                    corporate: {
                        title: 'حلول مؤسسية لأعمالك',
                        desc: 'مواقع شركات حديثة تبني صورة مهنية للشركة وتعرض خدماتك ومنتجاتك وتساعد على جذب العملاء وبناء الثقة في أعمالك.'
                    },
                    redesign: {
                        title: 'AI — الذكاء الاصطناعي',
                        desc: 'وكيل ذكاء اصطناعي. نطبّق تقنيات الذكاء الاصطناعي الحديثة في منتجات الويب وعمليات الأعمال، وننشئ مساعدين أذكياء ونؤتمت المهام ونطوّر حلول الذكاء الاصطناعي.'
                    }
                }
            },

            process: {
                eyebrow: 'مراحل التعاون',
                title: 'مراحل العمل',
                subtitle: 'مسار واضح ومتوقع من الفكرة الأولى إلى موقع جاهز.',
                steps: {
                    step1: {
                        title: 'مناقشة المهمة',
                        desc: 'ندرس أهداف المنتج أو الموقع والجمهور المستهدف والأقسام المطلوبة والتركيز المطلوب.'
                    },
                    step2: {
                        title: 'تطوير منتج أو موقع خاص',
                        desc: 'نطبّق أحدث حلول الذكاء الاصطناعي ونحسّن قاعدة العملاء ونتكامل مع منتجات أخرى.'
                    },
                    step3: {
                        title: 'الاختبار وتسليم المشروع',
                        desc: 'نختبر المشروع ونعرضه عليك ونعتمده ونشرح كل شيء ببساطة وننقل جميع الحقوق إليك. وبحسب الاتفاق يمكننا متابعة دعم المشروع.'
                    }
                }
            },

            contact: {
                eyebrow: 'تواصل',
                title: 'هل أنت مستعد لمناقشة مشروعك؟',
                links: {
                    email: 'البريد الإلكتروني',
                    telegram: 'تليجرام',
                    zoom: 'زوم'
                }
            },

            toast: {
                copied: 'تم النسخ إلى الحافظة',
                copyFailed: 'فشل النسخ التلقائي — انسخ العنوان يدوياً'
            },

            footer: {
                copy: 'صُنع بعناية للكود النظيف. ‎© 2024–2026 DEV.PORTFOLIO‎',
                top: 'إلى الأعلى ↑'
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
        languages: ['ru', 'en', 'ar'],
        t: translate
    };
})();
