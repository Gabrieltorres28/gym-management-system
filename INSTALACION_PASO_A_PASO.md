# 🚀 GUÍA DE INSTALACIÓN PASO A PASO

## ⚠️ Si te da "Error interno del servidor"

**Causa:** Las dependencias no están instaladas.

---

## 📋 PASOS PARA SOLUCIONAR

### 🔹 Paso 1: Abrir Terminal/CMD

**Windows:**
- Presiona `Win + R`
- Escribe `cmd` y presiona Enter
- O usa PowerShell

**Mac:**
- Presiona `Cmd + Espacio`
- Escribe "Terminal" y presiona Enter

**Linux:**
- Presiona `Ctrl + Alt + T`

---

### 🔹 Paso 2: Navegar a la carpeta del proyecto

```bash
cd ruta/donde/descomprimiste/gym-management-system
```

Ejemplo:
```bash
# Windows
cd C:\Users\TuUsuario\Downloads\gym-management-system

# Mac/Linux
cd ~/Downloads/gym-management-system
```

---

### 🔹 Paso 3: Instalar dependencias

#### Opción A: Script Automático (RECOMENDADO)

**Windows:**
```bash
install.bat
```

**Mac/Linux:**
```bash
chmod +x install.sh
./install.sh
```

#### Opción B: Manual

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar .env (edítalo con tus credenciales de PostgreSQL)
# Windows: notepad .env
# Mac/Linux: nano .env

# 3. Generar Prisma
npx prisma generate

# 4. Crear tablas en la base de datos
npx prisma migrate dev --name init
```

---

### 🔹 Paso 4: Configurar Base de Datos

#### A. Verificar que PostgreSQL esté corriendo

**Windows:**
1. Presiona `Win + R`
2. Escribe `services.msc`
3. Busca "postgresql"
4. Debe decir "En ejecución"
5. Si no, click derecho → Iniciar

**Mac:**
```bash
brew services list
# postgresql debe estar "started"

# Si no está corriendo:
brew services start postgresql
```

**Linux:**
```bash
sudo systemctl status postgresql

# Si no está corriendo:
sudo systemctl start postgresql
```

#### B. Crear la base de datos

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Dentro de psql, escribir:
CREATE DATABASE gym_db;

# Salir
\q
```

#### C. Configurar archivo .env

Abre el archivo `.env` y edita esta línea:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/gym_db?schema=public"
```

Reemplaza:
- **usuario**: tu usuario de PostgreSQL (generalmente `postgres`)
- **contraseña**: tu contraseña de PostgreSQL

Ejemplo:
```env
DATABASE_URL="postgresql://postgres:micontraseña123@localhost:5432/gym_db?schema=public"
```

---

### 🔹 Paso 5: Iniciar el Servidor

```bash
npm run dev
```

Si todo salió bien, deberías ver:
```
🚀 Servidor corriendo en http://localhost:3000
📊 Ambiente: production
```

---

### 🔹 Paso 6: Abrir en el Navegador

Abre tu navegador y ve a:
```
http://localhost:3000
```

---

## ✅ CHECKLIST RÁPIDO

Antes de empezar, verifica:

- [ ] Node.js instalado (v16 o superior)
  ```bash
  node --version
  ```

- [ ] npm instalado
  ```bash
  npm --version
  ```

- [ ] PostgreSQL instalado y corriendo
  ```bash
  psql --version
  ```

- [ ] Base de datos `gym_db` creada

- [ ] Archivo `.env` configurado con tus credenciales

---

## 🆘 ERRORES COMUNES Y SOLUCIONES RÁPIDAS

### ❌ "Cannot find module 'express'" (o cualquier otro módulo)

**Solución:**
```bash
npm install
```

### ❌ "Can't reach database server"

**Soluciones:**
1. Verifica que PostgreSQL esté corriendo
2. Verifica las credenciales en `.env`
3. Verifica que la base de datos `gym_db` exista

### ❌ "Port 3000 is already in use"

**Solución:**
Edita `.env` y cambia el puerto:
```env
PORT=3001
```

### ❌ "prisma migrate failed"

**Solución:**
```bash
# Regenerar cliente
npx prisma generate

# Intentar de nuevo
npx prisma migrate dev --name init
```

---

## 🎯 COMANDOS ÚTILES

```bash
# Ver estructura de la base de datos
npx prisma studio

# Reiniciar base de datos (elimina datos)
npx prisma migrate reset

# Ver logs del servidor
npm run dev
# (mantener corriendo y revisar mensajes)

# Detener el servidor
Ctrl + C
```

---

## 📞 ¿TODAVÍA NO FUNCIONA?

Lee el archivo **TROUBLESHOOTING.md** que tiene soluciones más detalladas.

---

## 💡 DESPUÉS DE LA INSTALACIÓN

Una vez que el sistema esté corriendo:

1. Ve a http://localhost:3000
2. Click en "Nuevo Socio"
3. Completa los datos
4. ¡Listo! Ya tenés tu primer socio

---

**¡El error más común es simplemente olvidar ejecutar `npm install`! 😊**

Si seguiste estos pasos, el sistema debería funcionar perfectamente.
