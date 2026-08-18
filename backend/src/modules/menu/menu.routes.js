const express = require('express');
const controller = require('./menu.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate);

// Everyone can view; only Admin/Manager can modify
router.get('/categories', controller.listCategories);
router.post('/categories', authorize('ADMIN', 'MANAGER'), controller.createCategory);

router.get('/items', controller.listItems);
router.post('/items', authorize('ADMIN', 'MANAGER'), controller.createItem);
router.patch('/items/:id', authorize('ADMIN', 'MANAGER'), controller.updateItem);
router.patch('/items/:id/status', authorize('ADMIN', 'MANAGER'), controller.setItemStatus);

module.exports = router;
