#!/bin/bash
# Script para instalar PostgreSQL

echo "Instalando PostgreSQL..."
sudo apt update
sudo apt install -y postgresql postgresql-contrib

echo "Iniciando servicio de PostgreSQL..."
sudo systemctl start postgresql
sudo systemctl enable postgresql

echo "PostgreSQL instalado correctamente!"
echo "Ahora ejecuta: sudo -u postgres psql"
echo "Y luego dentro de psql ejecuta: CREATE DATABASE hackernews;"
echo "Y luego: CREATE USER hackeruser WITH PASSWORD 'hackerpass';"
echo "Y luego: GRANT ALL PRIVILEGES ON DATABASE hackernews TO hackeruser;"
echo "Y finalmente: \q para salir"

