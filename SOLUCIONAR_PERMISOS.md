# 🔧 Solucionar Permisos de Base de Datos

## Problema
El usuario `hackeruser` no tiene permisos para crear tablas.

## Solución

Ejecuta estos comandos en tu terminal:

### PASO 1: Entrar a PostgreSQL
```bash
sudo -u postgres psql
```

### PASO 2: Dar permisos al usuario (dentro de PostgreSQL)

Ejecuta estos comandos uno por uno:

```sql
ALTER USER hackeruser CREATEDB;
```

```sql
\c hackernews
```

```sql
GRANT ALL ON SCHEMA public TO hackeruser;
```

```sql
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO hackeruser;
```

```sql
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO hackeruser;
```

```sql
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO hackeruser;
```

```sql
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO hackeruser;
```

```sql
\q
```

### PASO 3: Reiniciar el backend

Ahora reinicia el servidor y debería funcionar.

