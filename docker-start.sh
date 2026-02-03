#!/bin/sh
set -e

echo "Esperando a MySQL en $DB_HOST:$DB_PORT..."
until nc -z "$DB_HOST" "$DB_PORT"; do
  echo "MySQL aún no está listo... reintentando en 2s"
  sleep 2
done

echo "MySQL listo. Iniciando API..."
node dist/main.js
