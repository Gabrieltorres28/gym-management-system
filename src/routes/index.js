const express = require('express');
const router = express.Router();

const DashboardController = require('../controllers/DashboardController');
const MemberController = require('../controllers/MemberController');
const PaymentController = require('../controllers/PaymentController');

// Dashboard
router.get('/', DashboardController.index);

// Members
router.get('/members', MemberController.index);
router.get('/members/new', MemberController.create);
router.post('/members', MemberController.store);
router.get('/members/:id', MemberController.show);
router.get('/members/:id/edit', MemberController.edit);
router.put('/members/:id', MemberController.update);
router.delete('/members/:id', MemberController.destroy);

// Payments
router.get('/payments/new', PaymentController.create);
router.post('/payments', PaymentController.store);

module.exports = router;
