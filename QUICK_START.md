# Швидкий старт

## Крок 1: Підготовка бази даних

### PostgreSQL
```sql
CREATE DATABASE library_db;
```

Або використовуйте H2 (для розробки) - просто закоментуйте PostgreSQL налаштування в `application.yml` та розкоментуйте H2.

## Крок 2: Запуск Backend

```bash
cd backend
mvn clean package
mvn spring-boot:run
```

Backend запуститься на `http://localhost:8080`

## Крок 3: Запуск Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend запуститься на `http://localhost:3000`

## Тестові облікові записи

- **Адміністратор:**
  - Email: `admin@library.com`
  - Пароль: `admin123`

- **Користувач:**
  - Email: `user@library.com`
  - Пароль: `user123`

## Перевірка роботи

1. Відкрийте `http://localhost:3000`
2. Перегляньте каталог книг
3. Увійдіть як адміністратор
4. Перейдіть до адмін-панелі та створіть нову книгу

## Усунення проблем

### Backend не запускається
- Перевірте, чи запущений PostgreSQL
- Перевірте налаштування в `application.yml`
- Переконайтеся, що використовується Java 17

### Frontend не запускається
- Перевірте, чи встановлені всі залежності: `npm install`
- Перевірте, чи запущений backend на порту 8080

### Помилки авторизації
- Перевірте, чи токен зберігається в localStorage
- Перевірте CORS налаштування (вже налаштовано в SecurityConfig)



