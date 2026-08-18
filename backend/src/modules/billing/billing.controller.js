const catchAsync = require('../../utils/catchAsync');
const service = require('./billing.service');

exports.generate = catchAsync(async (req, res) => {
  res.status(201).json({ success: true, data: await service.generate(req.body.orderId) });
});

exports.getById = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.getById(req.params.id) });
});

exports.list = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.list() });
});
