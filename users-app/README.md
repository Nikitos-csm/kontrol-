# Users App

React + Vite + Ant Design. Данные: https://randomuser.me/api/?results=100

```
npm install
npm run dev
```

- Список из 100 пользователей кэшируется в localStorage (ключ users-cache), после F5 карточки не меняются.
- Кнопка обновления рядом с «Применить» загружает новых 100 пользователей.
- Адрес API: src/api/users.js
