const express = require('express');
const controller = require('./kitchen.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER', 'KITCHEN'));

router.get('/orders', controller.activeOrders);
router.patch('/orders/:id/status', controller.advance);

module.exports = router;
