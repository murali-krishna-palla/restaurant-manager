const express = require('express');
const controller = require('./billing.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER', 'CASHIER'));

router.get('/', controller.list);
router.post('/', controller.generate);
router.get('/:id', controller.getById);

module.exports = router;
