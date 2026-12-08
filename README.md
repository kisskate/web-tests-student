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

Скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` данными учебного аккаунта Testboard. Эти данные нужны для входа через API, публикации и подготовки объявлений для гостевых тестов. Локальный файл .env исключён из Git. При каждом запуске сценарий регистрации создаёт тестовый аккаунт с новым email.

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

## Лабораторная работа

В `tests/create` пять тестов публикации, в `tests/favorites` пять тестов гостевого избранного. Каждый тест получает новый контекст браузера. Для публикации фикстура `authedPage` выполняет вход учебного пользователя. Для гостевых сценариев фикстура `ads` создаёт объявления через отдельный API-контекст. Фотография находится в `assets/test-photo.png`.

Фикстура сохраняет ID созданных объявлений и при завершении теста сверяет ID, владельца и уникальное название перед удалением. Для работы с учебным стендом укажите `BASE_URL=https://testboard.avito.com` в локальном `.env`.

Список тестов и пример запуска одного сценария по названию

```bash
npx playwright test tests/create tests/favorites --list
npx playwright test tests/create -g "цена выше лимита"
```

Три повтора лабораторной, полный набор вместе с практикой и просмотр последнего отчёта

```bash
npx playwright test tests/create tests/favorites --repeat-each=3
npx playwright test
npx playwright show-report
```

В отчёте откройте упавший тест и выберите Trace для просмотра шагов, состояния страницы и сетевых запросов. Каждый новый запуск перезаписывает предыдущий отчёт.

## Материалы курса

- [Практика по автоматизации UI](docs/01-first-test.md)
- [Лабораторная работа](docs/03-laboratory.md)
- [Спецификация API Testboard](https://testboard.avito.com/docs/swagger.json)
