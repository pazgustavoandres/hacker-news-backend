# 📘 Guía Paso a Paso: Instalar PostgreSQL y Crear la Base de Datos

## PASO 1: Instalar PostgreSQL

Ejecuta estos comandos en tu terminal (uno por uno):

```bash
# Actualizar el sistema
sudo apt update

# Instalar PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Iniciar el servicio
sudo systemctl start postgresql

# Hacer que se inicie automáticamente al arrancar el sistema
sudo systemctl enable postgresql
```

**IMPORTANTE:** Te pedirá tu contraseña cuando uses `sudo`. Es la contraseña de tu usuario de Ubuntu.

## PASO 2: Verificar que PostgreSQL está corriendo

```bash
sudo systemctl status postgresql
```

Deberías ver un mensaje verde que dice "active (running)".

## PASO 3: Crear la Base de Datos

Ejecuta este comando para entrar a PostgreSQL:

```bash
sudo -u postgres psql
```

**IMPORTANTE:** Después de ejecutar este comando, verás que el cursor cambia a algo como:
```
postgres=#
```

Esto significa que estás DENTRO de PostgreSQL. Ahora ejecuta estos comandos (copia y pega uno por uno):

```sql
CREATE DATABASE hackernews;
```

Presiona Enter. Deberías ver: `CREATE DATABASE`

```sql
CREATE USER hackeruser WITH PASSWORD 'hackerpass';
```

Presiona Enter. Deberías ver: `CREATE ROLE`

```sql
GRANT ALL PRIVILEGES ON DATABASE hackernews TO hackeruser;
```

Presiona Enter. Deberías ver: `GRANT`

```sql
\q
```

Presiona Enter. Esto te saca de PostgreSQL y vuelves a tu terminal normal.

## PASO 4: Verificar que la base de datos existe

```bash
sudo -u postgres psql -l
```

Deberías ver una lista de bases de datos, incluyendo "hackernews".

## ✅ ¡Listo!

Ahora puedes ejecutar el backend con:
```bash
cd /home/pazgustavoandres/back
npm start
```

