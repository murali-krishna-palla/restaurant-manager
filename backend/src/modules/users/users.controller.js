const catchAsync = require('../../utils/catchAsync');
const service = require('./users.service');

exports.list = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.list() });
});

exports.create = catchAsync(async (req, res) => {
  const { name, email, password, roleName } = req.body;
  res.status(201).json({ success: true, data: await service.create({ name, email, password, roleName }) });
});

exports.update = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.update(req.params.id, req.body) });
});

exports.remove = catchAsync(async (req, res) => {
  await service.remove(req.params.id);
  res.json({ success: true, message: 'User deactivated' });
});
