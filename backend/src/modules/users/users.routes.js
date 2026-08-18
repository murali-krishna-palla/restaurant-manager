const express = require('express');
const controller = require('./users.controller');
const { authenticate } = require('../../middleware/auth.middleware');
const { authorize } = require('../../middleware/rbac.middleware');

const router = express.Router();
router.use(authenticate, authorize('ADMIN', 'MANAGER'));

router.get('/', controller.list);
router.post('/', authorize('ADMIN'), controller.create);
router.patch('/:id', authorize('ADMIN'), controller.update);
router.delete('/:id', authorize('ADMIN'), controller.remove);

module.exports = router;
