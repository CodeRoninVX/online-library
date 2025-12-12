# Онлайн Бібліотека - Online Library

Повнофункціональний веб-додаток для управління каталогом книг з можливістю перегляду, пошуку та додавання до обраного.

## Технології

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security (JWT)
- Spring Data JPA
- PostgreSQL
- Maven

### Frontend
- React 18
- TypeScript
- Vite
- Material UI (MUI)
- React Router
- Axios

## Структура проекту

```
online-library/
├── backend/          # Spring Boot додаток
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/onlinelibrary/
│   │       │       ├── controller/    # REST контролери
│   │       │       ├── service/       # Бізнес-логіка
│   │       │       ├── repository/    # JPA репозиторії
│   │       │       ├── entity/       # JPA сутності
│   │       │       ├── dto/          # Data Transfer Objects
│   │       │       ├── security/      # JWT та Security конфігурація
│   │       │       └── config/       # Конфігурація
│   │       └── resources/
│   │           └── application.yml
│   └── pom.xml
└── frontend/         # React додаток
    ├── src/
    │   ├── pages/    # Сторінки
    │   ├── components/ # Компоненти
    │   ├── api/      # API клієнт
    │   └── context/  # React контекст
    ├── package.json
    └── vite.config.ts
```

## Встановлення та запуск

### Передумови

- Java 17
- Maven 3.9+
- Node.js 18+
- PostgreSQL 12+ (або H2 для розробки)

### Backend

1. Створіть базу даних PostgreSQL:
```sql
CREATE DATABASE library_db;
```

2. Налаштуйте підключення в `backend/src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/library_db
    username: postgres
    password: postgres
```

3. Запустіть backend:
```bash
cd backend
mvn clean package
mvn spring-boot:run
```

Backend буде доступний на `http://localhost:8080`

### Frontend

1. Встановіть залежності:
```bash
cd frontend
npm install
```

2. Запустіть frontend:
```bash
npm run dev
```

Frontend буде доступний на `http://localhost:3000`

## Тестові облікові записи

Після першого запуску створюються тестові користувачі:

- **Адміністратор:**
  - Email: `admin@library.com`
  - Пароль: `admin123`

- **Користувач:**
  - Email: `user@library.com`
  - Пароль: `user123`

## API Endpoints

### Публічні
- `GET /api/books` - Пошук книг (з фільтрами)
- `GET /api/books/{id}` - Деталі книги
- `GET /api/authors` - Список авторів
- `GET /api/genres` - Список жанрів
- `POST /api/auth/register` - Реєстрація
- `POST /api/auth/login` - Вхід

### Для авторизованих користувачів
- `GET /api/favorites` - Список обраного
- `POST /api/favorites/{bookId}` - Додати до обраного
- `DELETE /api/favorites/{bookId}` - Видалити з обраного
- `GET /api/favorites/check/{bookId}` - Перевірити чи в обраному

### Для адміністраторів
- `POST /api/books` - Створити книгу
- `PUT /api/books/{id}` - Оновити книгу
- `DELETE /api/books/{id}` - Видалити книгу
- `POST /api/authors` - Створити автора
- `PUT /api/authors/{id}` - Оновити автора
- `DELETE /api/authors/{id}` - Видалити автора
- `POST /api/genres` - Створити жанр
- `PUT /api/genres/{id}` - Оновити жанр
- `DELETE /api/genres/{id}` - Видалити жанр

## Функціональність

### Для гостей
- Перегляд каталогу книг
- Пошук за назвою, автором
- Фільтрація за жанром
- Перегляд деталей книги

### Для зареєстрованих користувачів
- Всі функції гостя
- Додавання книг до обраного
- Перегляд списку обраного

### Для адміністраторів
- Всі функції користувача
- CRUD операції з книгами
- CRUD операції з авторами
- CRUD операції з жанрами

## Ліцензія

Цей проект створено для навчальних цілей.



