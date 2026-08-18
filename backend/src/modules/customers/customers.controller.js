const catchAsync = require('../../utils/catchAsync');
const service = require('./customers.service');

exports.list = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.list() });
});

exports.create = catchAsync(async (req, res) => {
  res.status(201).json({ success: true, data: await service.create(req.body) });
});

exports.history = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.history(req.params.id) });
});
