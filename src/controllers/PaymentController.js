const PaymentModel = require('../models/Payment');
const MemberModel = require('../models/Member');

class PaymentController {
  // Mostrar formulario de pago
  static async create(req, res) {
    try {
      const memberId = req.query.memberId;
      const member = await MemberModel.getById(memberId);

      if (!member) {
        return res.status(404).render('error', { 
          message: 'Socio no encontrado' 
        });
      }

      res.render('payments/create', { 
        member,
        title: 'Registrar Pago' 
      });
    } catch (error) {
      console.error('Error al mostrar formulario de pago:', error);
      res.status(500).render('error', { 
        message: 'Error al cargar el formulario',
        error 
      });
    }
  }

  // Registrar pago
  static async store(req, res) {
    try {
      const { memberId } = req.body;
      await PaymentModel.create(req.body);
      res.redirect(`/members/${memberId}`);
    } catch (error) {
      console.error('Error al registrar pago:', error);
      res.status(500).render('error', { 
        message: 'Error al registrar el pago',
        error 
      });
    }
  }
}

module.exports = PaymentController;
