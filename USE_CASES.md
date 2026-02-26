# 📖 Casos de Uso - Sistema de Gestión de Gimnasio

## 🎯 Escenarios Comunes

### Caso 1: Nuevo Socio se Inscribe

**Situación:** Llega una persona nueva al gimnasio

**Pasos:**
1. Abrir sistema → Click "Nuevo Socio"
2. Ingresar datos:
   - Nombre: "María Rodríguez"
   - DNI: "40123456"
   - Teléfono: "11 4567-8901"
   - Email: "maria@email.com" (opcional)
   - Membresía: "Mensual"
3. Click "Crear Socio"

**Resultado:**
- ✅ Socio creado con estado ACTIVE
- ✅ Fecha de inicio: Hoy
- ✅ Fecha de vencimiento: Hoy + 30 días
- ✅ Aparece en la lista de socios activos

---

### Caso 2: Socio Paga su Membresía (Activo)

**Situación:** Un socio activo viene a renovar su membresía

**Estado actual del socio:**
- Estado: ACTIVE
- Vence: 15/03/2026 (en 15 días)

**Pasos:**
1. Buscar socio por nombre o DNI
2. Click en el socio → Ver detalle
3. Click "Registrar Pago"
4. Ingresar:
   - Monto: $5000
   - Método: Efectivo
   - Notas: "Pago mensual marzo"
5. Confirmar

**Resultado:**
- ✅ Pago registrado
- ✅ Nueva fecha de vencimiento: 15/04/2026 (30 días desde la fecha anterior)
- ✅ Estado: ACTIVE (se mantiene)
- ✅ Aparece en historial de pagos

---

### Caso 3: Socio Vencido Vuelve al Gimnasio

**Situación:** Un socio que dejó de ir hace 2 meses vuelve

**Estado actual del socio:**
- Estado: EXPIRED
- Vencía: 20/12/2025 (hace 2 meses)

**Pasos:**
1. Buscar socio en filtro "Vencidos"
2. Click en el socio
3. Click "Registrar Pago"
4. Ingresar:
   - Monto: $5000
   - Método: Transferencia
5. Confirmar

**Resultado:**
- ✅ Pago registrado
- ✅ Nueva fecha de vencimiento: HOY + 30 días (26/03/2026)
- ✅ Estado: ACTIVE
- ✅ Ya no aparece en la lista de vencidos

---

### Caso 4: Consultar Vencimientos del Día

**Situación:** Es lunes y querés saber quiénes vencen hoy

**Pasos:**
1. Ir a Dashboard
2. Mirar la tarjeta "Vencidos"
3. Click en "Ver Vencidos" o ir a Socios → Filtro "Vencidos"

**Resultado:**
- ✅ Lista de todos los socios con membresía vencida
- ✅ Tarjetas en ROJO
- ✅ Se puede llamar a cada uno para que renueve

---

### Caso 5: Buscar un Socio Específico

**Situación:** Un socio llega y querés ver su información

**Pasos:**
1. Ir a "Socios"
2. Usar el buscador:
   - Por nombre: "Juan"
   - Por DNI: "12345678"
3. Click "Buscar"

**Resultado:**
- ✅ Aparecen todos los socios que coinciden
- ✅ Se puede acceder al detalle de cualquiera

---

### Caso 6: Cambiar Datos de un Socio

**Situación:** Un socio cambió de número de teléfono

**Pasos:**
1. Buscar y ver detalle del socio
2. Click "Editar"
3. Modificar el teléfono
4. Click "Guardar Cambios"

**Resultado:**
- ✅ Datos actualizados
- ✅ Se mantienen fechas y pagos
- ✅ Vuelve al detalle del socio

---

### Caso 7: Eliminar un Socio

**Situación:** Un socio pide la baja definitiva

**Pasos:**
1. Ver detalle del socio
2. Scroll hasta "Zona de Peligro"
3. Click "Eliminar Socio"
4. Confirmar la acción

**Resultado:**
- ✅ Socio eliminado permanentemente
- ✅ Historial de pagos también eliminado
- ⚠️ Acción irreversible

---

### Caso 8: Revisar Ingresos del Mes

**Situación:** Fin de mes, querés saber cuánto ingresó

**Pasos:**
1. Ir al Dashboard
2. Ver tarjeta "Ingresos del Mes"

**Resultado:**
- ✅ Total de pagos del mes actual
- ✅ Se actualiza automáticamente con cada pago
- ✅ Se reinicia cada 1° de mes

---

## 🔄 Flujos Automáticos

### Actualización de Estados

**Cada vez que se accede a la lista de socios:**
1. Sistema verifica todas las fechas de vencimiento
2. Si `endDate < hoy` → cambia estado a EXPIRED
3. Lista se muestra actualizada

**No hay que hacer nada manual** ✅

### Cálculo de Vencimientos al Pagar

**El sistema decide automáticamente:**

```
Si socio.status == EXPIRED O socio.endDate < hoy:
    nueva_endDate = HOY + 30 días
    status = ACTIVE

Si socio.status == ACTIVE Y socio.endDate >= hoy:
    nueva_endDate = endDate_actual + 30 días
    status = ACTIVE
```

---

## 💡 Mejores Prácticas

### Para el Uso Diario

✅ **Inicio del día:** Revisar Dashboard para ver estadísticas
✅ **Al recibir pago:** Buscar socio y registrar pago inmediatamente
✅ **Fin de semana:** Revisar "Vencidos" para hacer seguimiento
✅ **Fin de mes:** Revisar "Ingresos del Mes" para contabilidad

### Para Mantener el Sistema Ordenado

✅ **DNI único:** Nunca duplicar DNI de socios
✅ **Teléfonos actualizados:** Facilita el contacto
✅ **Notas en pagos:** Anotar detalles importantes
✅ **Backups regulares:** Respaldar la base de datos

### Errores Comunes a Evitar

❌ No registrar pagos → el sistema marca como vencido
❌ Duplicar DNIs → falla al crear socio
❌ Olvidar hacer backup → riesgo de pérdida de datos
❌ No actualizar teléfonos → dificulta seguimiento

---

## 📊 Interpretación del Dashboard

### Total Socios
- **Qué significa:** Todos los socios registrados (activos + vencidos)
- **Cuándo revisar:** Para conocer el tamaño del gimnasio

### Activos
- **Qué significa:** Socios con membresía vigente
- **Cuándo revisar:** Para saber ocupación actual
- **Meta:** Mantener este número alto

### Vencidos
- **Qué significa:** Socios que no renovaron a tiempo
- **Cuándo revisar:** Diariamente para hacer seguimiento
- **Meta:** Mantener este número bajo

### Ingresos del Mes
- **Qué significa:** Suma de todos los pagos del mes actual
- **Cuándo revisar:** Fin de mes para contabilidad
- **Uso:** Proyectar ingresos y gastos

---

## 🎨 Código de Colores

| Color | Significado | Dónde aparece |
|-------|-------------|---------------|
| 🟢 Verde | Activo / Exitoso | Estado de socio, botón de pago |
| 🔴 Rojo | Vencido / Peligro | Estado de socio, botón eliminar |
| 🔵 Azul | Acción principal | Botones de acción, Dashboard |
| ⚪ Gris | Información neutral | Campos de formulario |

---

**¡Sistema diseñado para ser simple e intuitivo! 💪**

Si tenés dudas sobre algún caso específico, consultá el README.md o la guía de inicio rápido.
