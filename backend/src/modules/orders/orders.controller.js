const catchAsync = require('../../utils/catchAsync');
const service = require('./orders.service');

exports.create = catchAsync(async (req, res) => {
  const { tableId, customerId, items, specialInstruction } = req.body;
  const order = await service.create({
    tableId,
    customerId,
    items,
    specialInstruction,
    createdBy: req.user.id,
  });

  // Notify the Kitchen Display in real time
  req.app.get('io')?.to('kitchen').emit('order:new', order);

  res.status(201).json({ success: true, data: order });
});

exports.list = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.list(req.query) });
});

exports.getById = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.getById(req.params.id) });
});

exports.updateStatus = catchAsync(async (req, res) => {
  const order = await service.updateStatus(req.params.id, req.body.status);

  const io = req.app.get('io');
  io?.to('kitchen').emit('order:statusUpdated', { id: order.id, status: order.status });
  io?.to('frontdesk').emit('order:statusUpdated', { id: order.id, status: order.status });

  res.json({ success: true, data: order });
});
