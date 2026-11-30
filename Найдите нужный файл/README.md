# Найдите нужный файл

Учебный проект по структуре Next.js App Router. Главная страница содержит список задач, а `/about` — страницу «О нас».

## Запуск

В терминале перейдите в эту папку и выполните:

```powershell
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Ответы по структуре

1. Главная страница — `app/page.tsx`.
2. Глобальные стили — `app/globals.css`.
3. API товаров — `app/api/products/route.ts` (GET `/api/products`).
4. Логика сохранения задач в `localStorage` — `lib/tasks.ts`.
5. Заголовок вкладки браузера — `metadata.title` в `app/layout.tsx`.
6. Для страницы `/contacts` создайте `app/contacts/page.tsx`.
7. Установить зависимости: `npm install`.
8. Запустить проект локально: `npm run dev`.
9. Проверить типы TypeScript: `npm run typecheck` (то же, что `npx tsc --noEmit`).

## Исправление типа Task

В `lib/types.ts` поле `done` имеет тип `boolean`. Строка `"false"` — это строка, а не логическое значение, поэтому она не подходит. Исправленное значение — `done: false`; объявление типа менять не нужно. Пример исправленной задачи используется в `lib/tasks.ts`.

Ответы проверены по соответствующим файлам проекта, маршрутам App Router и npm-скриптам в `package.json`; команды запускаются из этой папки.
