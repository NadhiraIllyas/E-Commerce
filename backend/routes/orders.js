const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderToPaid,
  updateOrderToDelivered
} = require('../controllers/orderController');
const { auth, adminAuth } = require('../middleware/auth');

// Protected routes
router.post('/', auth, [
  body('orderItems').isArray({ min: 1 }).withMessage('Order items required'),
  body('shippingAddress').notEmpty().withMessage('Shipping address required'),
  body('paymentMethod').notEmpty().withMessage('Payment method required'),
  body('itemsPrice').isFloat({ min: 0 }).withMessage('Items price must be positive'),
  body('taxPrice').isFloat({ min: 0 }).withMessage('Tax price must be positive'),
  body('shippingPrice').isFloat({ min: 0 }).withMessage('Shipping price must be positive'),
  body('totalPrice').isFloat({ min: 0 }).withMessage('Total price must be positive')
], createOrder);

router.get('/myorders', auth, getMyOrders);
router.get('/:id', auth, getOrderById);
router.put('/:id/pay', auth, updateOrderToPaid);

// Admin routes
router.get('/', auth, adminAuth, getAllOrders);
router.put('/:id/deliver', auth, adminAuth, updateOrderToDelivered);

module.exports = router;