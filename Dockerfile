FROM node:20-alpine

WORKDIR /app

# Копируем файлы package.json и pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Устанавливаем pnpm
RUN npm install -g pnpm

# Устанавливаем зависимости
RUN pnpm install

# Копируем исходный код
COPY . .

# Экспонируем порт
EXPOSE 5424

# Запускаем сервер
CMD ["node", "server.js"] 