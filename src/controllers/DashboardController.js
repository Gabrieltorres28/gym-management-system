const MemberModel = require('../models/Member');

class DashboardController {
  static async index(req, res) {
    try {
      const stats = await MemberModel.getDashboardStats();
      
      res.render('dashboard/index', {
        stats,
        title: 'Dashboard'
      });
    } catch (error) {
      console.error('Error al cargar dashboard:', error);
      res.status(500).render('error', { 
        message: 'Error al cargar el dashboard',
        error 
      });
    }
  }
}

module.exports = DashboardController;
