# Інструкція з встановлення та запуску

## Необхідні інструменти

Для запуску проекту потрібно встановити:

### 1. Maven (для Backend)

**Варіант 1: Завантажити з офіційного сайту**
1. Завантажте Maven з https://maven.apache.org/download.cgi
2. Розпакуйте архів
3. Додайте `bin` директорію Maven до змінної середовища PATH

**Варіант 2: Використати Chocolatey (якщо встановлений)**
```powershell
choco install maven
```

**Варіант 3: Використати IDE (IntelliJ IDEA / Eclipse)**
- IntelliJ IDEA має вбудований Maven
- Можна запустити проект безпосередньо з IDE

### 2. Node.js та npm (для Frontend)

**Варіант 1: Завантажити з офіційного сайту**
1. Завантажте Node.js з https://nodejs.org/ (LTS версія)
2. Встановіть (npm встановиться автоматично)
3. Перезапустіть PowerShell

**Варіант 2: Використати Chocolatey**
```powershell
choco install nodejs
```

**Перевірка встановлення:**
```powershell
node --version
npm --version
```

## Запуск проекту

### Крок 1: Запуск Backend

1. Відкрийте PowerShell в директорії проекту
2. Перейдіть в директорію backend:
```powershell
cd backend
```

3. Запустіть проект:
```powershell
mvn spring-boot:run
```

Або якщо використовуєте IDE:
- IntelliJ IDEA: Відкрийте `OnlineLibraryApplication.java` і натисніть Run
- Eclipse: ПКМ на проекті → Run As → Spring Boot App

**Примітка:** Якщо PostgreSQL не встановлений, можна використати H2 (in-memory база даних):
- Відкрийте `backend/src/main/resources/application.yml`
- Закоментуйте секцію PostgreSQL
- Розкоментуйте секцію H2

### Крок 2: Запуск Frontend

1. Відкрийте новий термінал PowerShell
2. Перейдіть в директорію frontend:
```powershell
cd frontend
```

3. Встановіть залежності (тільки перший раз):
```powershell
npm install
```

4. Запустіть dev сервер:
```powershell
npm run dev
```

## Перевірка роботи

1. Backend повинен запуститися на `http://localhost:8080`
2. Frontend повинен запуститися на `http://localhost:3000`
3. Відкрийте браузер і перейдіть на `http://localhost:3000`

## Тестові облікові записи

- **Адміністратор:**
  - Email: `admin@library.com`
  - Пароль: `admin123`

- **Користувач:**
  - Email: `user@library.com`
  - Пароль: `user123`

## Усунення проблем

### Maven не знайдено
- Перевірте, чи Maven додано до PATH
- Перезапустіть PowerShell після встановлення
- Спробуйте використати повний шлях до mvn.exe

### npm не знайдено
- Перевірте, чи Node.js встановлений: `node --version`
- Перезапустіть PowerShell після встановлення Node.js
- Спробуйте використати повний шлях до npm.cmd

### Помилки під час запуску Backend
- Перевірте версію Java (потрібна Java 17, але Java 24 також може працювати)
- Перевірте налаштування бази даних в `application.yml`
- Переконайтеся, що порт 8080 не зайнятий

### Помилки під час запуску Frontend
- Переконайтеся, що backend запущений
- Перевірте, чи порт 3000 не зайнятий
- Спробуйте видалити `node_modules` і запустити `npm install` знову



