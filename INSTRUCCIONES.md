# 📋 Instrucciones para Ejecutar el Proyecto

## Paso 1: Verificar PostgreSQL

Primero, verifica que PostgreSQL esté instalado y corriendo:

```bash
# Verificar si PostgreSQL está corriendo
sudo systemctl status postgresql

# Si no está corriendo, iniciarlo:
sudo systemctl start postgresql
```

## Paso 2: Crear la Base de Datos (si no la has creado)

```bash
# Entrar a PostgreSQL
sudo -u postgres psql
```

Dentro de PostgreSQL, ejecuta estos comandos:

```sql
CREATE DATABASE hackernews;
CREATE USER hackeruser WITH PASSWORD 'hackerpass';
GRANT ALL PRIVILEGES ON DATABASE hackernews TO hackeruser;
\q
```

## Paso 3: Verificar el archivo .env

Asegúrate de que el archivo `.env` en la carpeta `back` tenga esta configuración:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hackernews
DB_USER=hackeruser
DB_PASSWORD=hackerpass
PORT=3001
HACKER_NEWS_API_URL=http://hn.algolia.com/api/v1/search_by_date?query=nodejs
```

## Paso 4: Iniciar el Backend

```bash
cd /home/pazgustavoandres/back
npm start
```

Deberías ver:
- ✅ Conectado a la base de datos PostgreSQL
- ✅ Tablas creadas o ya existen
- 🚀 Servidor corriendo en http://localhost:3001
- ⏰ Tarea programada iniciada

## Paso 5: Iniciar el Frontend (en otra terminal)

Abre una NUEVA terminal y ejecuta:

```bash
cd /home/pazgustavoandres/front
npm start
```

El frontend se abrirá automáticamente en tu navegador en `http://localhost:3000`

## ✅ Verificar que todo funciona

1. El backend debería estar corriendo en http://localhost:3001
2. El frontend debería estar corriendo en http://localhost:3000
3. Deberías ver los artículos de Hacker News en la tabla
4. Puedes hacer clic en "Eliminar" para eliminar artículos

## 🔍 Solución de Problemas

### Error: "No se puede conectar a la base de datos"
- Verifica que PostgreSQL esté corriendo: `sudo systemctl status postgresql`
- Verifica las credenciales en el archivo `.env`
- Verifica que la base de datos exista: `sudo -u postgres psql -l`

### Error: "Error al cargar los artículos"
- Verifica que el backend esté corriendo en http://localhost:3001
- Abre http://localhost:3001 en tu navegador, deberías ver un mensaje JSON
- Verifica que CORS esté habilitado (ya está configurado)

### No aparecen artículos
- Espera unos minutos, la tarea programada se ejecuta cada hora
- O puedes reiniciar el backend para que ejecute la primera búsqueda inmediatamente

