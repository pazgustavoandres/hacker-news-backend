# Backend - Hacker News API

## Instalación

### 1. Instalar PostgreSQL

Ejecuta el script de instalación:
```bash
./install_postgres.sh
```

Si el script no funciona, instala manualmente:
```bash
sudo apt update
sudo apt install -y postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Crear la Base de Datos

```bash
sudo -u postgres psql
```

Dentro de PostgreSQL, ejecuta:
```sql
CREATE DATABASE hackernews;
CREATE USER hackeruser WITH PASSWORD 'hackerpass';
GRANT ALL PRIVILEGES ON DATABASE hackernews TO hackeruser;
\q
```

### 3. Instalar Dependencias

```bash
npm install
```

### 4. Configurar Variables de Entorno

Copia el archivo .env.example a .env:
```bash
cp .env.example .env
```

### 5. Ejecutar el Servidor

```bash
npm start
```

O en modo desarrollo (con auto-reload):
```bash
npm run dev
```

El servidor estará corriendo en http://localhost:3001

