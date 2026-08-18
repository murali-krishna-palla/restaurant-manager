const catchAsync = require('../../utils/catchAsync');
const service = require('./tables.service');

exports.list = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.list() });
});

exports.create = catchAsync(async (req, res) => {
  res.status(201).json({ success: true, data: await service.create(req.body) });
});

exports.update = catchAsync(async (req, res) => {
  const data = req.body.status
    ? await service.updateStatus(req.params.id, req.body.status)
    : await service.update(req.params.id, req.body);
  res.json({ success: true, data });
});
