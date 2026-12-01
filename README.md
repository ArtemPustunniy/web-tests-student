# UI-тесты Testboard

Учебный проект на JavaScript и Playwright Test для сайта [Testboard](https://testboard.avito.com/).

## Подготовка

```bash
npm ci
npx playwright install chromium
```

Скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD`. Файл `.env` содержит секреты и не добавляется в Git.

## Архитектура

- `pages/` — локаторы и действия Page Object;
- `helpers/auth.js` — вход через API и установка сессии в localStorage;
- `fixtures/auth.fixture.js` — фикстура `authedPage`;
- `configs/environment.js` — адрес стенда и учётные данные;
- `tests/practice/` — независимые тестовые сценарии и проверки.

## Запуск

```bash
npm test -- tests/practice
npm test -- tests/practice -g "пустая форма"
npm test -- tests/practice -g "авторизованный пользователь"
npm test -- tests/practice --repeat-each=3
npm run report
```

Гостевой сценарий можно запускать без `.env`. Учётные данные проверяются только при создании авторизованной фикстуры.
