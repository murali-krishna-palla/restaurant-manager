const express = require('express');
const controller = require('./reports.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER'));

router.get('/sales', controller.sales);
router.get('/orders', controller.orders);
router.get('/menu', controller.menu);
router.get('/tables', controller.tables);
router.get('/payments', controller.payments);

module.exports = router;
