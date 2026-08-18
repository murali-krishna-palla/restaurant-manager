const express = require('express');
const controller = require('./orders.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate);

router.get('/', authorize('ADMIN', 'MANAGER', 'CASHIER', 'WAITER', 'KITCHEN'), controller.list);
router.post('/', authorize('ADMIN', 'MANAGER', 'WAITER'), controller.create);
router.get('/:id', authorize('ADMIN', 'MANAGER', 'CASHIER', 'WAITER', 'KITCHEN'), controller.getById);
router.patch(
  '/:id/status',
  authorize('ADMIN', 'MANAGER', 'WAITER', 'KITCHEN'),
  controller.updateStatus
);

module.exports = router;
