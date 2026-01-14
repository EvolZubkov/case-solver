# Деплой Case-Solver на Koyeb + Neon

## Шаг 1: Создание базы данных в Neon

1. Перейди на [neon.tech](https://neon.tech) и зарегистрируйся (можно через GitHub)

2. Нажми **"Create Project"**
   - Project name: `case-solver`
   - Region: выбери ближайший (например, `eu-central-1` для Европы)
   - Нажми **"Create Project"**

3. После создания ты увидишь **Connection string** — скопируй её!
   Она выглядит так:
   ```
   postgresql://username:password@ep-xxx.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```
   **Сохрани эту строку — она понадобится!**

---

## Шаг 2: Загрузка кода на GitHub

1. Создай новый репозиторий на [github.com](https://github.com/new)
   - Repository name: `case-solver`
   - Visibility: Public или Private
   - Нажми **"Create repository"**

2. Загрузи код (в терминале в папке проекта):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/ТВОЙ_ЛОГИН/case-solver.git
   git push -u origin main
   ```

---

## Шаг 3: Деплой на Koyeb

1. Перейди на [koyeb.com](https://www.koyeb.com) и зарегистрируйся (можно через GitHub)

2. Нажми **"Create App"**

3. Выбери **"GitHub"** и подключи свой аккаунт GitHub

4. Выбери репозиторий `case-solver`

5. Настройки сборки:
   - **Builder**: `Dockerfile`
   - **Dockerfile location**: `Dockerfile` (по умолчанию)

6. Настройки окружения — добавь переменную:
   - Нажми **"Add Variable"**
   - Name: `DATABASE_URL`
   - Value: *вставь Connection string из Neon (из Шага 1)*

7. Настройки сервиса:
   - **Port**: `8000`
   - **App name**: `case-solver`
   - **Region**: выбери тот же регион, что и в Neon

8. Нажми **"Deploy"**

---

## Шаг 4: Инициализация базы данных

После первого деплоя нужно создать таблицы. Это произойдёт автоматически при первом запуске игры, но если будут проблемы:

1. В Neon Dashboard перейди в **SQL Editor**

2. Выполни этот SQL:
   ```sql
   CREATE TABLE IF NOT EXISTS cards (
     id SERIAL PRIMARY KEY,
     content TEXT NOT NULL,
     tag TEXT NOT NULL
   );

   CREATE TABLE IF NOT EXISTS cases (
     id SERIAL PRIMARY KEY,
     content TEXT NOT NULL,
     tag TEXT NOT NULL
   );

   CREATE TABLE IF NOT EXISTS games (
     id SERIAL PRIMARY KEY,
     game_state JSONB NOT NULL,
     is_over BOOLEAN DEFAULT FALSE,
     result TEXT
   );
   ```

---

## Готово! 🎉

После успешного деплоя Koyeb даст тебе URL вида:
```
https://case-solver-ТВОЙ_ЛОГИН.koyeb.app
```

Этот URL можно давать пользователям для игры!

---

## Возможные проблемы

### "Database connection error"
- Проверь, что `DATABASE_URL` правильно скопирован в Koyeb
- Убедись, что в конце строки есть `?sslmode=require`

### "Build failed"
- Проверь логи в Koyeb Dashboard
- Убедись, что все файлы загружены в GitHub

### Игра не загружается
- Подожди 1-2 минуты после деплоя
- Проверь логи в Koyeb → твой сервис → Logs

---

## Обновление приложения

Для обновления просто сделай push в GitHub:
```bash
git add .
git commit -m "Update"
git push
```
Koyeb автоматически пересоберёт и задеплоит новую версию.
