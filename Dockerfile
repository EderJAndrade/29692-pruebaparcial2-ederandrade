FROM node:20-alpine

WORKDIR /app

# Necesario para "esperar a MySQL"
RUN apk add --no-cache netcat-openbsd

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

# Copiamos el script de arranque y lo ejecutamos
COPY docker-start.sh /app/docker-start.sh
CMD ["sh", "/app/docker-start.sh"]
