# UI тесты Testboard

## Запуск и отладка

```bash
# Установка зависимостей
npm ci
npx playwright install chromium

# Все тесты проекта
npm test

# Запуск с видимым браузером
npm test -- --headed

# Пошаговая отладка в Playwright Inspector
npm test -- --debug

# Интерактивный режим Playwright
npm test -- --ui

# Открыть HTML-отчёт после запуска
npm run report
```