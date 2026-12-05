# UI-тесты Testboard

Учебный проект на JavaScript и Playwright Test для сайта [Testboard](https://testboard.avito.com/). Проект содержит практику по Page Object и лабораторную по публикации объявлений и гостевому избранному.

## Покрытие

Практика:

- проверка ошибок пустой формы входа;
- вход через API и проверка email в профиле.

Лабораторная — 10 независимых тестов:

- `C1` — публикация объявления через UI, проверка в профиле, каталоге и карточке;
- `C2` — ошибки обязательных полей пустой формы;
- `C3` — ограничение цены в 1 000 000 ₽;
- `C4` — ограничение количества в 100 штук;
- `C5` — перенаправление гостя со страницы создания на вход;
- `F1` — пустое избранное нового гостя;
- `F2` — добавление карточки в избранное;
- `F3` — сохранение избранного после обновления;
- `F4` — удаление карточки из избранного;
- `F5` — поиск без результатов и восстановление двух карточек после очистки поиска.

`C1`, `F1`–`F4` — позитивные сценарии. `C2`–`C5` и `F5` — негативные проверки.

## Архитектура

- `pages/` — локаторы и действия Page Object;
- `helpers/auth.js` — вход через API и установка сессии;
- `helpers/advertisements.js` — уникальные данные и API-запросы объявлений;
- `fixtures/auth.fixture.js` — `authedPage`, API-фабрика и безопасная очистка;
- `configs/environment.js` — адрес стенда и учётные данные;
- `tests/practice/`, `tests/create/`, `tests/favorites/` — сценарии и проверки результата;
- `assets/test-photo.png` — фотография для тестовых объявлений.

Каждый тест получает новый контекст браузера. Объявления получают уникальные названия и удаляются в teardown даже при падении проверки. Перед удалением фикстура сверяет владельца с учебным пользователем и удаляет только зарегистрированные UUID текущего теста.

## Подготовка

Требуются Node.js 22.15 или новее и Git.

```bash
npm ci
npx playwright install chromium
```

Скопируйте `.env.example` в `.env` и заполните данные учебного аккаунта:

```dotenv
BASE_URL=https://testboard.avito.com
E2E_USER_EMAIL=your-email@example.com
E2E_USER_PASSWORD=your-password
```

`.env`, токены, сессии и результаты прогонов исключены из Git.

## Запуск

```bash
# Весь проект, включая практику
npx playwright test

# Только 10 тестов лабораторной
npx playwright test tests/create tests/favorites

# Обязательный тройной прогон лабораторной
npx playwright test tests/create tests/favorites --repeat-each=3

# Отдельный тест, например C1
npx playwright test tests/create tests/favorites -g "C1:"
```

## Отчёт и диагностика

```bash
npx playwright show-report
```

При падении Playwright сохраняет screenshot и trace в `test-results`. Trace можно открыть из HTML-отчёта или командой:

```bash
npx playwright show-trace path/to/trace.zip
```
