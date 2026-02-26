# 💪 Sistema de Gestión de Gimnasio

Sistema completo y listo para producción para gestionar socios, pagos y membresías de un gimnasio pequeño/mediano.

## 🚀 Características

### ✅ Funcionalidades Implementadas

- **Dashboard Completo**
  - Total de socios
  - Socios activos
  - Socios vencidos
  - Ingresos del mes actual

- **Gestión de Socios**
  - ✅ Crear socio
  - ✅ Editar socio
  - ✅ Eliminar socio
  - ✅ Ver detalle completo
  - ✅ Buscar por nombre o DNI
  - ✅ Filtrar por estado (Todos/Activos/Vencidos)

- **Sistema de Pagos**
  - ✅ Registrar pago desde el detalle del socio
  - ✅ Extensión automática de membresía
  - ✅ Historial completo de pagos
  - ✅ Múltiples métodos de pago (Efectivo, Transferencia, Tarjeta)

- **Lógica Automática**
  - ✅ Actualización automática de estados (ACTIVE/EXPIRED)
  - ✅ Cálculo de vencimientos
  - ✅ Extensión inteligente de membresías

## 🛠️ Stack Tecnológico

- **Backend**: Node.js + Express
- **Base de datos**: PostgreSQL
- **ORM**: Prisma
- **Frontend**: EJS (Server-side rendering)
- **Estilos**: TailwindCSS (CDN)
- **Arquitectura**: MVC

## 📋 Requisitos Previos

- Node.js v16 o superior
- PostgreSQL v12 o superior
- npm o yarn

## 🔧 Instalación

### 1. Clonar o descargar el proyecto

```bash
cd gym-management-system
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la base de datos

Edita el archivo `.env` con tus credenciales de PostgreSQL:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/gym_db?schema=public"
PORT=3000
NODE_ENV=production
```

### 4. Crear la base de datos y ejecutar migraciones

```bash
# Generar el cliente de Prisma
npm run prisma:generate

# Crear y aplicar las migraciones
npm run prisma:migrate

# Opcional: Abrir Prisma Studio para ver la base de datos
npm run prisma:studio
```

### 5. Iniciar el servidor

**Modo desarrollo (con auto-reload):**
```bash
npm run dev
```

**Modo producción:**
```bash
npm start
```

El sistema estará disponible en: `http://localhost:3000`

## 📱 Características del Diseño

- ✅ **Mobile-first**: Optimizado para dispositivos móviles
- ✅ **Responsive**: Se adapta a tablets y desktop
- ✅ **Botones grandes**: Fácil navegación táctil
- ✅ **Colores intuitivos**:
  - 🟢 Verde = Activo
  - 🔴 Rojo = Vencido
  - 🔵 Azul = Acciones principales
- ✅ **Diseño minimalista**: Sin elementos innecesarios

## 🎯 Flujo de Uso

### Agregar un Socio

1. Dashboard → "Nuevo Socio"
2. Completar formulario (nombre, DNI, teléfono, etc.)
3. Sistema calcula automáticamente vencimiento en 30 días
4. Socio creado con estado ACTIVE

### Registrar un Pago

1. Ver detalle del socio
2. Click en "Registrar Pago"
3. Ingresar monto y método de pago
4. Sistema automáticamente:
   - Si está vencido → nueva fecha = hoy + 30 días
   - Si está activo → extiende desde fecha actual + 30 días
   - Cambia estado a ACTIVE

### Buscar Socios

- Buscar por nombre (búsqueda parcial)
- Buscar por DNI
- Filtrar por estado: Todos/Activos/Vencidos

## 📊 Estructura del Proyecto

```
gym-management-system/
├── prisma/
│   └── schema.prisma          # Esquema de base de datos
├── src/
│   ├── controllers/           # Controladores MVC
│   │   ├── DashboardController.js
│   │   ├── MemberController.js
│   │   └── PaymentController.js
│   ├── models/                # Modelos de datos
│   │   ├── Member.js
│   │   └── Payment.js
│   ├── routes/                # Rutas de la aplicación
│   │   └── index.js
│   ├── views/                 # Vistas EJS
│   │   ├── dashboard/
│   │   ├── members/
│   │   ├── payments/
│   │   ├── layout.ejs
│   │   └── error.ejs
│   └── server.js              # Servidor principal
├── .env                       # Variables de entorno
├── package.json               # Dependencias
└── README.md                  # Este archivo
```

## 🔐 Modelos de Datos

### Member (Socio)

- `id`: UUID único
- `fullName`: Nombre completo
- `dni`: DNI único
- `phone`: Teléfono
- `email`: Email (opcional)
- `membershipType`: Tipo de membresía
- `startDate`: Fecha de inicio
- `endDate`: Fecha de vencimiento
- `status`: ACTIVE | EXPIRED
- `createdAt`: Fecha de creación

### Payment (Pago)

- `id`: UUID único
- `memberId`: Relación con Member
- `amount`: Monto del pago
- `paymentDate`: Fecha del pago
- `method`: CASH | TRANSFER | CARD
- `notes`: Notas adicionales (opcional)
- `createdAt`: Fecha de creación

## 🔄 Lógica de Negocio

### Actualización Automática de Estados

Cada vez que se listan los socios, se ejecuta un middleware que:

1. Busca todos los socios con `endDate < hoy`
2. Cambia su `status` a `EXPIRED`
3. Los socios activos aparecen en verde
4. Los socios vencidos aparecen en rojo

### Extensión de Membresías al Pagar

Cuando se registra un pago:

**Si el socio está VENCIDO:**
```
nueva_endDate = hoy + 30 días
status = ACTIVE
```

**Si el socio está ACTIVO:**
```
nueva_endDate = endDate_actual + 30 días
status = ACTIVE (se mantiene)
```

## 🚨 Manejo de Errores

- Validación de DNI único
- Mensajes de error claros
- Confirmación antes de eliminar
- Página de error amigable

## 📈 Próximas Mejoras Sugeridas (Post v1.0)

- [ ] Autenticación de usuarios (login)
- [ ] Roles y permisos
- [ ] Reportes en PDF
- [ ] Gráficos de ingresos
- [ ] Notificaciones de vencimiento
- [ ] Sistema de descuentos
- [ ] Backup automático de base de datos
- [ ] Integración con sistemas de pago online

## 🐛 Reporte de Bugs

Si encuentras algún error, por favor documenta:

1. Qué estabas haciendo
2. Qué esperabas que pasara
3. Qué pasó en realidad
4. Logs del servidor (si están disponibles)

## 📝 Notas de Producción

### Seguridad

- [ ] Cambiar credenciales de base de datos
- [ ] Configurar CORS si es necesario
- [ ] Usar HTTPS en producción
- [ ] Hacer backup regular de la base de datos

### Performance

- El sistema está optimizado para hasta 1000 socios activos
- Las consultas están indexadas por DNI
- Los queries incluyen solo los datos necesarios

### Mantenimiento

- Revisar logs periódicamente
- Monitorear espacio en disco
- Actualizar dependencias regularmente

## 📄 Licencia

MIT License - Uso libre para proyectos personales y comerciales

## 👨‍💻 Soporte

Sistema desarrollado para uso en gimnasios pequeños y medianos.
Listo para producción y fácil de mantener.

---

**¡Sistema listo para usar! 💪**
