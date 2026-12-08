# UI-тесты Testboard

Проект на JavaScript и Playwright Test для сайта [Testboard](https://testboard.avito.com/).

## Подготовка

```bash
npm ci
npx playwright install chromium
```

Скопируйте `.env.example` в `.env` и заполните `BASE_URL`, `E2E_USER_EMAIL` и `E2E_USER_PASSWORD`. Файл `.env` не добавляется в Git.

## Недавно просмотренные

Набор `tests/recently-viewed` проверяет:

- пустую историю нового гостя;
- порядок карточек по времени просмотра;
- лимит в пять последних объявлений;
- отсутствие дубля и перенос наверх после повторного просмотра;
- переключение сортировки;
- очистку гостевой истории;
- сохранение истории после обновления страницы;
- просмотр и очистку истории авторизованным пользователем.

Объявления создаются через API с уникальными данными. После каждого теста фикстура сверяет владельца и удаляет только объявления текущего теста. Авторизованная история очищается до и после сценария.

## Запуск

```bash
# Все тесты
npm test

# Только тесты недавно просмотренных
npm test -- tests/recently-viewed

# Тройной прогон
npm test -- tests/recently-viewed --repeat-each=3

# Видимый браузер
npm test -- tests/recently-viewed --headed

# HTML-отчёт
npm run report
```

При падении Playwright сохраняет screenshot и trace в `test-results`; каталог исключён из Git.
