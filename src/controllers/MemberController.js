const MemberModel = require('../models/Member');

class MemberController {
  // Listar socios
  static async index(req, res) {
    try {
      const { filter = 'ALL', search = '' } = req.query;
      
      let members;
      if (search.trim()) {
        members = await MemberModel.search(search.trim());
      } else {
        members = await MemberModel.getAll(filter);
      }

      res.render('members/index', {
        members,
        filter,
        search,
        title: 'Socios'
      });
    } catch (error) {
      console.error('Error al listar socios:', error);
      res.status(500).render('error', { 
        message: 'Error al cargar los socios',
        error 
      });
    }
  }

  // Mostrar formulario de crear socio
  static async create(req, res) {
    res.render('members/create', { title: 'Nuevo Socio' });
  }

  // Guardar nuevo socio
  static async store(req, res) {
    try {
      await MemberModel.create(req.body);
      res.redirect('/members');
    } catch (error) {
      console.error('Error al crear socio:', error);
      res.status(500).render('error', { 
        message: 'Error al crear el socio. Verifica que el DNI no esté duplicado.',
        error 
      });
    }
  }

  // Mostrar detalle del socio
  static async show(req, res) {
    try {
      const member = await MemberModel.getById(req.params.id);
      
      if (!member) {
        return res.status(404).render('error', { 
          message: 'Socio no encontrado' 
        });
      }

      res.render('members/show', { 
        member,
        title: member.fullName 
      });
    } catch (error) {
      console.error('Error al mostrar socio:', error);
      res.status(500).render('error', { 
        message: 'Error al cargar el socio',
        error 
      });
    }
  }

  // Mostrar formulario de edición
  static async edit(req, res) {
    try {
      const member = await MemberModel.getById(req.params.id);
      
      if (!member) {
        return res.status(404).render('error', { 
          message: 'Socio no encontrado' 
        });
      }

      res.render('members/edit', { 
        member,
        title: 'Editar Socio' 
      });
    } catch (error) {
      console.error('Error al cargar formulario de edición:', error);
      res.status(500).render('error', { 
        message: 'Error al cargar el formulario',
        error 
      });
    }
  }

  // Actualizar socio
  static async update(req, res) {
    try {
      await MemberModel.update(req.params.id, req.body);
      res.redirect(`/members/${req.params.id}`);
    } catch (error) {
      console.error('Error al actualizar socio:', error);
      res.status(500).render('error', { 
        message: 'Error al actualizar el socio',
        error 
      });
    }
  }

  // Eliminar socio
  static async destroy(req, res) {
    try {
      await MemberModel.delete(req.params.id);
      res.redirect('/members');
    } catch (error) {
      console.error('Error al eliminar socio:', error);
      res.status(500).render('error', { 
        message: 'Error al eliminar el socio',
        error 
      });
    }
  }
}

module.exports = MemberController;
