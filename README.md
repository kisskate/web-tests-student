# UI-тесты Testboard

Учебный проект школы QA Авито на JavaScript и Playwright Test для [Testboard](https://testboard.avito.com/).

| Участник | Форк |
| --- | --- |
| kisskate | [kisskate/web-tests-student](https://github.com/kisskate/web-tests-student) |

## Практика по архитектуре

В [tests/practice/login.spec.js](tests/practice/login.spec.js) три сценария. В каждом тесте подготовка Arrange, действие Act и проверки Assert разделены пустыми строками.

1. Пустая форма входа показывает ошибки «Email обязателен» и «Пароль обязателен».
2. После входа через API профиль показывает email учебного аккаунта из `.env`.
3. Гость регистрируется через форму. В созданном профиле отображается email, введённый при регистрации.

В `pages/` находятся локаторы и действия со страницами. Фикстура `authedPage` готовит сессию для второго теста. Проверки находятся в самих тестах.

## Установка

Нужны Git и Node.js версии 22.15 или новее.

```bash
git clone https://github.com/kisskate/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
```

Скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` данными учебного аккаунта Testboard. Эти данные нужны для сценария входа через API. При каждом запуске сценарий регистрации создаёт тестовый аккаунт с новым email.

## Запуск

Вся практика:

```bash
npm test -- tests/practice
```

Каждый сценарий отдельно:

```bash
npm test -- tests/practice -g "пустая форма"
npm test -- tests/practice -g "вход через API"
npm test -- tests/practice -g "регистрация"
```

Три повтора набора:

```bash
npm test -- tests/practice --repeat-each=3
```

HTML-отчёт:

```bash
npm run report
```

При падении теста снимок экрана и trace сохраняются в `test-results/`. Trace можно открыть из HTML-отчёта.

## Материалы курса

- [Практика по автоматизации UI](docs/01-first-test.md)
- [Лабораторная работа](docs/03-laboratory.md)
- [Спецификация API Testboard](https://testboard.avito.com/docs/swagger.json)
