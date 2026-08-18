const catchAsync = require('../../utils/catchAsync');
const service = require('./payments.service');

exports.payCash = catchAsync(async (req, res) => {
  const data = await service.payCash({ billId: req.body.billId, receivedBy: req.user.id });
  res.status(201).json({ success: true, data });
});

exports.createRazorpayOrder = catchAsync(async (req, res) => {
  const data = await service.createRazorpayOrder(req.body.billId);
  res.status(201).json({ success: true, data });
});

exports.verifyRazorpayPayment = catchAsync(async (req, res) => {
  const data = await service.verifyRazorpayPayment({ ...req.body, receivedBy: req.user.id });
  res.json({ success: true, data });
});

exports.history = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.history() });
});
