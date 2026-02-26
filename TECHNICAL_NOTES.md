# 🔧 Notas Técnicas - Desarrolladores

## 📐 Arquitectura

### Patrón MVC Implementado

```
├── Models (src/models/)
│   └── Lógica de negocio y acceso a datos
│
├── Views (src/views/)
│   └── Presentación con EJS + TailwindCSS
│
└── Controllers (src/controllers/)
    └── Orquestación entre Models y Views
```

### Flujo de una Request

```
Usuario → Route → Controller → Model → Prisma → PostgreSQL
                      ↓
                    View (EJS)
                      ↓
                  HTML + CSS
                      ↓
                   Usuario
```

---

## 🗄️ Base de Datos

### Relaciones

```sql
Member 1 ─── N Payment
  │
  └── Cascade Delete (al eliminar Member, se eliminan sus Payments)
```

### Índices

- `members.dni` → UNIQUE INDEX (búsqueda rápida y constraint)
- `members.id` → PRIMARY KEY
- `payments.id` → PRIMARY KEY
- `payments.memberId` → FOREIGN KEY

### Tipos de Datos

```typescript
enum Status {
  ACTIVE   // Membresía vigente
  EXPIRED  // Membresía vencida
}

enum PaymentMethod {
  CASH      // Efectivo
  TRANSFER  // Transferencia
  CARD      // Tarjeta
}
```

---

## 🎯 Lógica de Negocio Crítica

### updateExpiredMembers()

**Ubicación:** `src/models/Member.js`

**Propósito:** Actualizar automáticamente los estados

**Cuándo se ejecuta:**
- Al listar socios (`getAll`)
- Al buscar socios (`search`)
- Al obtener un socio (`getById`)
- Al obtener estadísticas (`getDashboardStats`)

**Implementación:**
```javascript
static async updateExpiredMembers() {
  const now = new Date();
  
  await prisma.member.updateMany({
    where: {
      endDate: { lt: now },
      status: 'ACTIVE'
    },
    data: { status: 'EXPIRED' }
  });
}
```

**Razón:** Garantiza que los estados estén siempre actualizados sin necesidad de cron jobs.

---

### Extensión de Membresía al Pagar

**Ubicación:** `src/models/Payment.js` → `create()`

**Lógica:**

```javascript
if (member.status === 'EXPIRED' || member.endDate < now) {
  // Caso 1: Socio vencido
  newEndDate = new Date();
  newEndDate.setDate(newEndDate.getDate() + 30);
} else {
  // Caso 2: Socio activo
  newEndDate = new Date(member.endDate);
  newEndDate.setDate(newEndDate.getDate() + 30);
}
```

**Transacción:**
```javascript
await prisma.$transaction([
  prisma.payment.create({ ... }),
  prisma.member.update({ 
    endDate: newEndDate,
    status: 'ACTIVE'
  })
]);
```

**Por qué transacción:** Si falla la actualización del Member, no se registra el Payment. Garantiza consistencia.

---

## 🔐 Validaciones

### Frontend (HTML5)

```html
<!-- DNI: Solo números, 7-8 dígitos -->
<input pattern="[0-9]{7,8}" required>

<!-- Email: Formato válido -->
<input type="email">

<!-- Amount: Número positivo -->
<input type="number" min="0" step="0.01" required>
```

### Backend (Prisma Schema)

```prisma
model Member {
  dni    String @unique  // Garantiza unicidad
  phone  String          // No nullable
  email  String?         // Nullable (opcional)
}
```

### Manejo de Errores

**Controllers:**
```javascript
try {
  // Operación
} catch (error) {
  console.error('Error:', error);
  res.status(500).render('error', { 
    message: 'Mensaje amigable',
    error 
  });
}
```

---

## 🎨 Frontend

### TailwindCSS (CDN)

**Ventajas:**
- ✅ No requiere compilación
- ✅ Rápido desarrollo
- ✅ Producción lista

**Configuración personalizada:**
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',   // Azul
        success: '#10b981',   // Verde
        danger: '#ef4444',    // Rojo
      }
    }
  }
}
```

### Diseño Responsive

**Breakpoints usados:**
- `sm:` → 640px (Tablet portrait)
- `md:` → 768px (Tablet landscape)
- `lg:` → 1024px (Desktop)

**Estrategia Mobile-First:**
```html
<!-- Por defecto: móvil -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
  <!-- 1 col móvil, 2 tablet, 4 desktop -->
</div>
```

---

## 🚀 Performance

### Optimizaciones Implementadas

1. **Include selectivo:**
```javascript
include: {
  payments: {
    orderBy: { paymentDate: 'desc' },
    take: 5  // Solo últimos 5 en lista
  }
}
```

2. **Índice en DNI:** Búsquedas O(log n)

3. **Transacciones:** Reduce round-trips a DB

4. **Static assets:** Express.static para CSS/JS

### Queries Eficientes

**Dashboard stats:**
```javascript
// 4 queries en paralelo con Promise.all
const [total, active, expired, income] = await Promise.all([...]);
```

---

## 🧪 Testing (Para implementar)

### Casos de Test Sugeridos

**Models:**
```javascript
describe('MemberModel', () => {
  test('debe crear socio con endDate = startDate + 30 días');
  test('debe actualizar estados vencidos correctamente');
  test('debe fallar con DNI duplicado');
});

describe('PaymentModel', () => {
  test('debe extender membresía si socio activo');
  test('debe resetear fecha si socio vencido');
  test('debe ejecutar en transacción');
});
```

**Controllers:**
```javascript
describe('MemberController', () => {
  test('GET /members debe retornar todos los socios');
  test('POST /members debe crear socio válido');
  test('DELETE /members/:id debe eliminar socio');
});
```

---

## 🔒 Seguridad (Para producción)

### Checklist

- [ ] **SQL Injection:** ✅ Prisma ORM previene (queries parametrizadas)
- [ ] **XSS:** ✅ EJS escapa HTML por defecto
- [ ] **CSRF:** ⚠️ No implementado (agregar tokens)
- [ ] **Rate Limiting:** ⚠️ No implementado
- [ ] **Input Validation:** ✅ HTML5 + Prisma schema
- [ ] **HTTPS:** ⚠️ Configurar en producción
- [ ] **Environment Variables:** ✅ Usando .env
- [ ] **Database Password:** ⚠️ Cambiar en producción

### Recomendaciones

1. **Agregar helmet.js:**
```javascript
const helmet = require('helmet');
app.use(helmet());
```

2. **Rate limiting:**
```javascript
const rateLimit = require('express-rate-limit');
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
```

3. **CSRF protection:**
```javascript
const csrf = require('csurf');
app.use(csrf());
```

---

## 📦 Dependencias

### Producción

```json
{
  "@prisma/client": "^5.22.0",  // ORM
  "express": "^4.21.2",          // Web framework
  "ejs": "^3.1.10",              // Template engine
  "method-override": "^3.0.0",   // PUT/DELETE support
  "dotenv": "^16.4.7"            // Env variables
}
```

### Desarrollo

```json
{
  "prisma": "^5.22.0",           // CLI de Prisma
  "nodemon": "^3.1.9"            // Auto-reload
}
```

---

## 🔄 Scripts NPM

```json
{
  "dev": "nodemon src/server.js",           // Desarrollo
  "start": "node src/server.js",            // Producción
  "prisma:generate": "prisma generate",     // Generar cliente
  "prisma:migrate": "prisma migrate dev",   // Migraciones
  "prisma:studio": "prisma studio"          // GUI de DB
}
```

---

## 🐛 Debug

### Logs Útiles

**Prisma query logs:**
```javascript
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});
```

**Express request logs:**
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

### Prisma Studio

```bash
npm run prisma:studio
```

Abre interfaz web en `http://localhost:5555` para ver/editar datos.

---

## 📈 Escalabilidad

### Limitaciones Actuales

- **Concurrencia:** Single-threaded Node.js (usar cluster en producción)
- **Base de datos:** PostgreSQL puede manejar 1000+ socios sin problema
- **Sesiones:** No hay manejo de sesiones (agregar para multi-usuario)

### Para Escalar

1. **Horizontal scaling:**
   - Usar PM2 o Docker Swarm
   - Load balancer (Nginx)

2. **Vertical scaling:**
   - Aumentar recursos de PostgreSQL
   - Índices adicionales si es necesario

3. **Caching:**
   - Redis para stats del dashboard
   - Cache de queries frecuentes

---

## 🔄 Futuras Mejoras Técnicas

### Prioridad Alta
- [ ] Tests unitarios e integración
- [ ] Autenticación JWT
- [ ] Rate limiting
- [ ] CSRF protection

### Prioridad Media
- [ ] Logs estructurados (Winston/Pino)
- [ ] Monitoring (Sentry/DataDog)
- [ ] CI/CD pipeline
- [ ] Docker containerization

### Prioridad Baja
- [ ] GraphQL API
- [ ] WebSockets para updates real-time
- [ ] PWA support
- [ ] Internacionalización (i18n)

---

## 📞 Contribuciones

Si mejorás el sistema, documentá:
1. Qué cambiaste y por qué
2. Cómo testearlo
3. Impacto en performance
4. Breaking changes (si los hay)

---

**Sistema diseñado para ser mantenible y extensible 🚀**
