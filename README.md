# 🚀 Hacker News Backend API

Backend API REST desarrollado en Node.js que obtiene artículos de Hacker News sobre Node.js y los almacena en PostgreSQL.

## 📋 Descripción

Este proyecto es parte de una prueba técnica Full Stack. El backend se conecta cada hora a la API de Hacker News para obtener artículos relacionados con Node.js, los almacena en una base de datos PostgreSQL y expone endpoints REST para que el frontend los consuma.

## ✨ Características

- ✅ API REST en Node.js con Express
- ✅ Tarea programada que ejecuta cada hora (node-cron)
- ✅ Conexión a PostgreSQL para almacenar artículos
- ✅ Endpoints para listar y eliminar artículos
- ✅ Soft delete: Los artículos eliminados no vuelven a aparecer
- ✅ CORS habilitado para comunicación con frontend

## 🛠️ Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **PostgreSQL** - Base de datos relacional
- **node-cron** - Tareas programadas
- **axios** - Cliente HTTP para API externa
- **pg** - Cliente PostgreSQL para Node.js

## 📦 Instalación

### Prerrequisitos

- Node.js (v18 o superior)
- npm
- PostgreSQL

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/pazgustavoandres/hacker-news-backend.git
cd hacker-news-backend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crea un archivo `.env` en la raíz del proyecto:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hackernews
DB_USER=hackeruser
DB_PASSWORD=hackerpass
PORT=3001
HACKER_NEWS_API_URL=http://hn.algolia.com/api/v1/search_by_date?query=nodejs
```

4. **Configurar PostgreSQL**

```bash
# Crear base de datos
sudo -u postgres psql
```

Dentro de PostgreSQL:
```sql
CREATE DATABASE hackernews;
CREATE USER hackeruser WITH PASSWORD 'hackerpass';
GRANT ALL PRIVILEGES ON DATABASE hackernews TO hackeruser;
ALTER USER hackeruser CREATEDB;
\c hackernews
GRANT ALL ON SCHEMA public TO hackeruser;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO hackeruser;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO hackeruser;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO hackeruser;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO hackeruser;
\q
```

5. **Iniciar el servidor**
```bash
npm start
```

El servidor estará corriendo en `http://localhost:3001`

## 📡 Endpoints API

### GET `/api/articles`
Obtiene todos los artículos con paginación.

**Query Parameters:**
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Artículos por página (default: 10)

**Ejemplo:**
```bash
GET http://localhost:3001/api/articles?page=1&limit=10
```

**Respuesta:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 20,
    "totalPages": 2
  }
}
```

### GET `/api/articles/:id`
Obtiene un artículo específico por ID.

**Ejemplo:**
```bash
GET http://localhost:3001/api/articles/1
```

### DELETE `/api/articles/:id`
Elimina un artículo (soft delete).

**Ejemplo:**
```bash
DELETE http://localhost:3001/api/articles/1
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Artículo eliminado correctamente",
  "data": {...}
}
```

## 🔄 Tarea Programada

El backend ejecuta una tarea programada cada hora que:
1. Obtiene artículos de la API de Hacker News
2. Filtra artículos eliminados previamente
3. Guarda los nuevos artículos en la base de datos
4. Actualiza artículos existentes

La tarea se ejecuta:
- Inmediatamente al iniciar el servidor
- Cada hora a los minutos 0 (ej: 1:00, 2:00, 3:00, etc.)

## 🗄️ Estructura de la Base de Datos

### Tabla `articles`
Almacena todos los artículos con los siguientes campos principales:
- `id` - ID único del artículo
- `objectID` - ID único de Hacker News
- `title` - Título del artículo
- `author` - Autor
- `url` - URL del artículo
- `deleted` - Flag de eliminación (soft delete)
- `saved_at` - Fecha de guardado

### Tabla `deleted_articles`
Almacena los objectIDs de artículos eliminados para evitar que vuelvan a aparecer.

## 📁 Estructura del Proyecto

```
back/
├── config/
│   └── database.js          # Configuración de PostgreSQL
├── models/
│   └── article.js           # Modelo de datos
├── routes/
│   └── articles.js          # Rutas de la API
├── services/
│   ├── hackerNewsService.js # Servicio para API externa
│   └── cronService.js       # Tarea programada
├── server.js                # Servidor principal
├── package.json             # Dependencias
└── .env                     # Variables de entorno
```

## 🧪 Desarrollo

Para ejecutar en modo desarrollo con auto-reload:

```bash
npm run dev
```

## 📝 Notas

- Los artículos eliminados nunca volverán a aparecer, incluso si la API externa los devuelve nuevamente
- La primera búsqueda de artículos se ejecuta automáticamente al iniciar el servidor
- El servidor crea las tablas automáticamente si no existen

## 🔗 Enlaces

- [API de Hacker News](http://hn.algolia.com/api/v1/search_by_date?query=nodejs)
- [Frontend del Proyecto](https://github.com/pazgustavoandres/hacker-news-frontend)

## 📄 Licencia

ISC
