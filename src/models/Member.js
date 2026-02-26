const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

class MemberModel {
  // Actualizar status de todos los socios basado en endDate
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

  // Obtener todos los socios (con status actualizado)
  static async getAll(filter = 'ALL') {
    await this.updateExpiredMembers();
    
    const where = {};
    if (filter === 'ACTIVE') {
      where.status = 'ACTIVE';
    } else if (filter === 'EXPIRED') {
      where.status = 'EXPIRED';
    }

    return await prisma.member.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        payments: {
          orderBy: { paymentDate: 'desc' },
          take: 5
        }
      }
    });
  }

  // Buscar socios por nombre o DNI
  static async search(query) {
    await this.updateExpiredMembers();
    
    return await prisma.member.findMany({
      where: {
        OR: [
          { fullName: { contains: query, mode: 'insensitive' } },
          { dni: { contains: query } }
        ]
      },
      orderBy: { createdAt: 'desc' },
      include: {
        payments: {
          orderBy: { paymentDate: 'desc' },
          take: 5
        }
      }
    });
  }

  // Obtener socio por ID
  static async getById(id) {
    await this.updateExpiredMembers();
    
    return await prisma.member.findUnique({
      where: { id },
      include: {
        payments: {
          orderBy: { paymentDate: 'desc' }
        }
      }
    });
  }

  // Crear socio
  static async create(data) {
    // Calcular endDate (30 días desde startDate)
    const startDate = data.startDate ? new Date(data.startDate) : new Date();
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 30);

    return await prisma.member.create({
      data: {
        ...data,
        startDate,
        endDate,
        status: 'ACTIVE'
      }
    });
  }

  // Actualizar socio
  static async update(id, data) {
    return await prisma.member.update({
      where: { id },
      data
    });
  }

  // Eliminar socio
  static async delete(id) {
    return await prisma.member.delete({
      where: { id }
    });
  }

  // Obtener estadísticas del dashboard
  static async getDashboardStats() {
    await this.updateExpiredMembers();
    
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [totalMembers, activeMembers, expiredMembers, monthlyIncome] = await Promise.all([
      prisma.member.count(),
      prisma.member.count({ where: { status: 'ACTIVE' } }),
      prisma.member.count({ where: { status: 'EXPIRED' } }),
      prisma.payment.aggregate({
        where: {
          paymentDate: {
            gte: firstDayOfMonth,
            lte: lastDayOfMonth
          }
        },
        _sum: { amount: true }
      })
    ]);

    return {
      totalMembers,
      activeMembers,
      expiredMembers,
      monthlyIncome: monthlyIncome._sum.amount || 0
    };
  }
}

module.exports = MemberModel;
