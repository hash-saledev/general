# DEV.PORTFOLIO

Коммерческое портфолио веб-разработчика на чистом HTML5, CSS3 и Vanilla JavaScript.
Без сборщиков, npm-зависимостей и сторонних библиотек (подключён только шрифт Google Fonts).

## Запуск

Сайт статический, достаточно любого веб-сервера из корня проекта:

```bash
python3 -m http.server 8080
# затем открыть http://localhost:8080/
```

Открывать `index.html` напрямую через `file://` не рекомендуется: браузеры ограничивают
`localStorage` и буфер обмена для локальных файлов.

## Структура

```
index.html          — разметка страницы
css/themes.css      — переменные светлой и тёмной тем
css/style.css       — базовые стили и компоненты
css/animations.css  — анимации появления, prefers-reduced-motion
css/responsive.css  — адаптивность (1920 → 360 px)
js/translations.js  — все тексты RU / EN
js/theme.js         — переключение темы и сохранение выбора
js/projects.js      — каталог проектов и модальное окно кейса
js/main.js          — язык, меню, анимации, бриф, модалка, тосты
assets/             — иконки и изображения
backup/             — резервные копии исходной версии
```

## Как добавить проект

Откройте `js/projects.js` и добавьте объект в массив `PROJECTS`:

```js
var PROJECTS = [
    {
        id: 'my-project',
        title: 'Название проекта',
        descriptionRu: 'Краткое описание на русском',
        descriptionEn: 'Short description in English',
        image: 'assets/images/my-project.jpg', // необязательно
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        url: 'https://example.com'             // необязательно
    }
];
```

Каталог, счётчик и карточки отрисуются автоматически. Если массив пуст,
показывается аккуратное пустое состояние. Без `image` используется
`assets/images/project-placeholder.svg`.

## Как изменить тексты

Все строки интерфейса находятся в `js/translations.js` (объекты `ru` и `en`).
Разметка подхватывает их через атрибуты `data-i18n`, `data-i18n-html`,
`data-i18n-aria`, `data-i18n-placeholder`.

## Контакты в шапке

Email, Telegram и WhatsApp берутся из объекта `CONTACTS` в начале `js/main.js`:

```js
var CONTACTS = {
    email: 'your-email@example.com',
    telegram: '@your_telegram',
    whatsapp: '+34XXXXXXXXX'
};
```

Подставьте реальные значения — других изменений не требуется. Ссылки формируются автоматически:
`mailto:` для email, `https://t.me/...` для Telegram (символ `@` можно оставить)
и `https://wa.me/...` для WhatsApp (пробелы, `+` и дефисы в номере допустимы).

Те же значения используются в секции «Контакты»: из них автоматически
собираются карточки-ссылки с иконками. Поля с пустыми значениями пропускаются.
