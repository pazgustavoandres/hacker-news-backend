# 📤 Guía para Subir el Código a GitHub

## Opción 1: Usar Personal Access Token (Recomendado)

### PASO 1: Crear un Personal Access Token en GitHub

1. Ve a GitHub.com e inicia sesión
2. Ve a: **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
3. Haz clic en **Generate new token (classic)**
4. Dale un nombre (ej: "hacker-news-backend")
5. Selecciona el scope: **repo** (marca la casilla completa)
6. Haz clic en **Generate token**
7. **COPIA EL TOKEN** (solo lo verás una vez)

### PASO 2: Subir el código

Ejecuta este comando en tu terminal:

```bash
cd /home/pazgustavoandres/back
git push -u origin main
```

Cuando te pida:
- **Username**: Tu usuario de GitHub (pazgustavoandres)
- **Password**: Pega el token que copiaste (NO tu contraseña)

---

## Opción 2: Usar SSH (Si tienes clave SSH configurada)

### PASO 1: Cambiar el remote a SSH

```bash
cd /home/pazgustavoandres/back
git remote set-url origin git@github.com:pazgustavoandres/hacker-news-backend.git
```

### PASO 2: Subir el código

```bash
git push -u origin main
```

---

## Opción 3: Configurar Git Credential Helper (Una vez, para siempre)

Después de hacer push con el token una vez, puedes configurar:

```bash
git config --global credential.helper store
```

Esto guardará tus credenciales para futuros push.

---

## Verificar que se subió

Después del push exitoso, ve a:
https://github.com/pazgustavoandres/hacker-news-backend

Deberías ver todos tus archivos allí.

