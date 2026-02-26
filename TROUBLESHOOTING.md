# 🔧 TROUBLESHOOTING - Solución de Problemas

## ❌ Error: "Error interno del servidor" al ejecutar npm start/dev

### Causa
Las dependencias de Node.js no están instaladas.

### ✅ Solución

#### Opción 1: Instalación Normal
```bash
cd gym-management-system
npm install
```

#### Opción 2: Si npm install falla
Instala las dependencias manualmente una por una:

```bash
# Dependencias de producción
npm install express
npm install ejs
npm install method-override
npm install dotenv
npm install @prisma/client

# Dependencias de desarrollo
npm install --save-dev prisma
npm install --save-dev nodemon
```

#### Opción 3: Limpiar cache y reinstalar
```bash
# Eliminar node_modules y package-lock.json
rm -rf node_modules package-lock.json

# Limpiar cache de npm
npm cache clean --force

# Reinstalar
npm install
```

---

## ❌ Error: "Cannot find module 'dotenv'"

### ✅ Solución
```bash
npm install dotenv
```

---

## ❌ Error: "Can't reach database server"

### Causa
PostgreSQL no está corriendo o las credenciales son incorrectas.

### ✅ Solución

#### 1. Verificar que PostgreSQL esté corriendo

**Windows:**
```
# Abrir "Servicios" (services.msc)
# Buscar "postgresql" y asegurarse que esté "Iniciado"
```

**Linux/Mac:**
```bash
# Verificar status
sudo systemctl status postgresql

# O
sudo service postgresql status

# Si no está corriendo, iniciarlo:
sudo systemctl start postgresql
```

#### 2. Verificar credenciales en .env

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/gym_db?schema=public"
```

Reemplaza:
- `usuario`: tu usuario de PostgreSQL (por defecto: `postgres`)
- `contraseña`: tu contraseña
- `gym_db`: nombre de tu base de datos

#### 3. Crear la base de datos si no existe

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE gym_db;

# Salir
\q
```

---

## ❌ Error: "Port 3000 is already in use"

### Causa
Otro proceso está usando el puerto 3000.

### ✅ Solución

#### Opción 1: Cambiar el puerto
Edita el archivo `.env`:
```env
PORT=3001
```

#### Opción 2: Liberar el puerto 3000

**Windows:**
```bash
# Encontrar el proceso
netstat -ano | findstr :3000

# Matar el proceso (reemplazar PID)
taskkill /PID [número_de_proceso] /F
```

**Linux/Mac:**
```bash
# Encontrar el proceso
lsof -i :3000

# Matar el proceso
kill -9 [PID]
```

---

## ❌ Error al ejecutar migraciones: "migration failed"

### ✅ Solución

#### 1. Regenerar el cliente de Prisma
```bash
npx prisma generate
```

#### 2. Aplicar migraciones
```bash
npx prisma migrate dev --name init
```

#### 3. Si persiste, resetear la base de datos (¡CUIDADO! Elimina todos los datos)
```bash
npx prisma migrate reset
```

---

## ❌ Error: "prisma is not recognized"

### Causa
Prisma no está instalado o no está en el PATH.

### ✅ Solución
```bash
# Instalar Prisma
npm install prisma --save-dev

# O usar npx (recomendado)
npx prisma generate
npx prisma migrate dev
```

---

## ❌ Página en blanco o sin estilos

### Causa
TailwindCSS (CDN) no carga o hay error en las vistas.

### ✅ Solución

#### 1. Verificar conexión a internet
TailwindCSS se carga desde CDN, necesita internet.

#### 2. Verificar consola del navegador
Presiona F12 y revisa errores en la consola.

#### 3. Verificar que el servidor esté corriendo
```bash
# Debe mostrar:
🚀 Servidor corriendo en http://localhost:3000
```

---

## ❌ "Unique constraint failed on dni"

### Causa
Estás intentando crear un socio con un DNI que ya existe.

### ✅ Solución
Cada socio debe tener un DNI único. Usa un DNI diferente.

---

## 🔍 CHECKLIST DE DIAGNÓSTICO

Si el sistema no funciona, verifica en orden:

- [ ] Node.js instalado (`node --version` debe mostrar v16 o superior)
- [ ] npm funciona (`npm --version`)
- [ ] PostgreSQL instalado y corriendo
- [ ] Base de datos `gym_db` creada
- [ ] Archivo `.env` configurado correctamente
- [ ] Dependencias instaladas (`node_modules` existe)
- [ ] Migraciones aplicadas (`npx prisma migrate dev`)
- [ ] Puerto 3000 disponible
- [ ] No hay errores en la consola del servidor

---

## 🆘 INSTALACIÓN DESDE CERO (Paso a Paso)

Si nada funciona, empieza de nuevo:

### 1. Requisitos Previos
```bash
# Verificar Node.js
node --version  # Debe ser v16 o superior

# Verificar npm
npm --version

# Verificar PostgreSQL
psql --version
```

### 2. Crear Base de Datos
```bash
# Conectar a PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE gym_db;

# Verificar
\l

# Salir
\q
```

### 3. Configurar Proyecto
```bash
# Descomprimir proyecto
unzip gym-management-system.zip
cd gym-management-system

# Configurar .env
# Editar con tu editor de texto favorito
# Actualizar DATABASE_URL con tus credenciales
```

### 4. Instalar Dependencias
```bash
npm install
```

### 5. Configurar Base de Datos
```bash
# Generar cliente Prisma
npx prisma generate

# Aplicar migraciones
npx prisma migrate dev --name init

# Verificar (opcional)
npx prisma studio
```

### 6. Iniciar Servidor
```bash
# Desarrollo
npm run dev

# O producción
npm start
```

### 7. Verificar
Abrir navegador en: `http://localhost:3000`

---

## 📞 LOGS ÚTILES PARA DEBUG

### Ver logs del servidor
```bash
npm run dev
# Dejar corriendo y ver mensajes de error
```

### Ver logs de Prisma
Edita `src/models/Member.js` y `src/models/Payment.js`:

```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],  // Agregar esta línea
});
```

### Ver estructura de la base de datos
```bash
npx prisma studio
# Abre navegador en localhost:5555
```

---

## 💡 TIPS IMPORTANTES

### Para Windows
- Usa PowerShell o CMD como administrador
- Verifica que PostgreSQL esté en el PATH
- Instala Windows Build Tools si hay errores de compilación

### Para Mac
- Usa Homebrew para instalar PostgreSQL: `brew install postgresql`
- Inicia el servicio: `brew services start postgresql`

### Para Linux
- Instala PostgreSQL: `sudo apt install postgresql postgresql-contrib`
- Inicia el servicio: `sudo systemctl start postgresql`
- Configura el usuario: `sudo -u postgres psql`

---

## 🎯 SI TODO FALLA

Contacta y proporciona:
1. Sistema operativo y versión
2. Versión de Node.js (`node --version`)
3. Versión de PostgreSQL (`psql --version`)
4. Error exacto que aparece
5. Logs completos del servidor

---

**¡El 99% de los problemas se resuelven con estos pasos! 💪**
