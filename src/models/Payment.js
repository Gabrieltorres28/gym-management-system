const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class PaymentModel {
  // Registrar pago y actualizar membresía
  static async create(data) {
    const { memberId, amount, method, notes } = data;

    // Obtener el socio
    const member = await prisma.member.findUnique({
      where: { id: memberId }
    });

    if (!member) {
      throw new Error('Socio no encontrado');
    }

    const now = new Date();
    let newEndDate;

    // Lógica de extensión de membresía
    if (member.status === 'EXPIRED' || member.endDate < now) {
      // Si está vencido: nueva endDate = hoy + 30 días
      newEndDate = new Date();
      newEndDate.setDate(newEndDate.getDate() + 30);
    } else {
      // Si está activo: extender desde endDate + 30 días
      newEndDate = new Date(member.endDate);
      newEndDate.setDate(newEndDate.getDate() + 30);
    }

    // Crear el pago y actualizar el socio en una transacción
    const result = await prisma.$transaction([
      prisma.payment.create({
        data: {
          memberId,
          amount: parseFloat(amount),
          method,
          notes: notes || null,
          paymentDate: now
        }
      }),
      prisma.member.update({
        where: { id: memberId },
        data: {
          endDate: newEndDate,
          status: 'ACTIVE'
        }
      })
    ]);

    return result[0]; // Retornar el pago creado
  }

  // Obtener pagos de un socio
  static async getByMemberId(memberId) {
    return await prisma.payment.findMany({
      where: { memberId },
      orderBy: { paymentDate: 'desc' }
    });
  }

  // Obtener todos los pagos
  static async getAll() {
    return await prisma.payment.findMany({
      include: {
        member: {
          select: {
            fullName: true,
            dni: true
          }
        }
      },
      orderBy: { paymentDate: 'desc' }
    });
  }
}

module.exports = PaymentModel;
