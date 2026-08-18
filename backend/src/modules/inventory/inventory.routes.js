const express = require('express');
const controller = require('./inventory.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER', 'INVENTORY'));

router.get('/ingredients', controller.listIngredients);
router.post('/ingredients', authorize('ADMIN', 'MANAGER', 'INVENTORY'), controller.createIngredient);
router.get('/low-stock', controller.lowStock);
router.get('/history', controller.history);
router.post('/transactions', controller.recordTransaction);

module.exports = router;
