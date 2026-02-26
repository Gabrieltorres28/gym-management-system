# 🚀 Guía de Inicio Rápido

## Para empezar en 5 minutos

### 1️⃣ Instalar dependencias

```bash
npm install
```

### 2️⃣ Configurar base de datos

Edita el archivo `.env`:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/gym_db?schema=public"
```

### 3️⃣ Crear base de datos

```bash
# Si la base de datos no existe, créala primero:
# psql -U postgres
# CREATE DATABASE gym_db;
# \q

# Luego ejecuta las migraciones:
npx prisma migrate dev --name init
```

### 4️⃣ Iniciar servidor

```bash
npm run dev
```

### 5️⃣ Abrir navegador

```
http://localhost:3000
```

---

## 📱 Primeros pasos en la aplicación

### Crear tu primer socio

1. Click en "Nuevo Socio"
2. Completar:
   - Nombre completo
   - DNI (único)
   - Teléfono
   - Email (opcional)
   - Tipo de membresía
3. Guardar → ¡Listo! El socio ahora está ACTIVO por 30 días

### Registrar un pago

1. Ir a "Socios"
2. Click en un socio
3. "Registrar Pago"
4. Ingresar monto y método
5. Confirmar → La membresía se extiende automáticamente

### Ver estadísticas

En el Dashboard verás:
- Total de socios
- Cuántos están activos
- Cuántos vencieron
- Ingresos del mes

---

## ⚠️ Problemas comunes

### Error: "Can't reach database server"

**Solución:** Verifica que PostgreSQL esté corriendo y las credenciales en `.env` sean correctas.

```bash
# En Windows con servicios:
# Abrir "Servicios" y verificar que postgresql esté corriendo

# En Linux/Mac:
sudo service postgresql status
# o
brew services list
```

### Error: "Unique constraint failed on dni"

**Solución:** Ese DNI ya existe. Cada socio debe tener un DNI único.

### La página no carga

**Solución:** Verifica que el servidor esté corriendo en el puerto correcto:

```bash
npm run dev
# Debe mostrar: 🚀 Servidor corriendo en http://localhost:3000
```

---

## 💡 Consejos

✅ **Usa Chrome o Firefox** para mejor experiencia
✅ **Prueba desde celular** - el diseño está optimizado para móvil
✅ **Haz backups** de la base de datos regularmente
✅ **Revisa el README.md** para más detalles

---

## 🆘 ¿Necesitas ayuda?

1. Lee el archivo `README.md` completo
2. Revisa los logs del servidor en la consola
3. Verifica la configuración de `.env`
4. Asegúrate de que PostgreSQL esté corriendo

---

**¡Todo listo para gestionar tu gimnasio! 💪**
