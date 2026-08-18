const catchAsync = require('../../utils/catchAsync');
const service = require('./kitchen.service');

exports.activeOrders = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.activeOrders() });
});

exports.advance = catchAsync(async (req, res) => {
  const order = await service.advance(req.params.id);

  const io = req.app.get('io');
  io?.to('kitchen').emit('order:statusUpdated', { id: order.id, status: order.status });
  io?.to('frontdesk').emit('order:statusUpdated', { id: order.id, status: order.status });

  res.json({ success: true, data: order });
});
