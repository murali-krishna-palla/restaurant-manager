const express = require('express');
const controller = require('./tables.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate);

router.get('/', authorize('ADMIN', 'MANAGER', 'CASHIER', 'WAITER'), controller.list);
router.post('/', authorize('ADMIN', 'MANAGER'), controller.create);
router.patch('/:id', authorize('ADMIN', 'MANAGER', 'WAITER'), controller.update);

module.exports = router;
