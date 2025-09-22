const router = require('express').Router();
const orderController = require('../controllers/orderController');

router.get('/getAll', orderController.getAllOrders);
router.post('/create', orderController.createOrder);
router.get('/getById/:id', orderController.getOrderById);
router.put('/update/:id', orderController.updateOrder);
router.delete('/delete/:id', orderController.deleteOrder);

// PayPal payment routes
router.post('/paypal/capture', orderController.capturePayPalPayment);
router.post('/paypal/cancel', orderController.cancelPayPalPayment);

module.exports = router;
