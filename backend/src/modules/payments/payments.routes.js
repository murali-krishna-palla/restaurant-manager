const express = require('express');
const controller = require('./payments.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER', 'CASHIER'));

router.get('/', authorize('ADMIN', 'MANAGER'), controller.history);
router.post('/cash', controller.payCash);
router.post('/razorpay/order', controller.createRazorpayOrder);
router.post('/razorpay/verify', controller.verifyRazorpayPayment);

module.exports = router;
