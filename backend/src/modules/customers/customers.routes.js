const express = require('express');
const controller = require('./customers.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER', 'CASHIER', 'WAITER'));

router.get('/', controller.list);
router.post('/', controller.create);
router.get('/:id/history', controller.history);

module.exports = router;
