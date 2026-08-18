const catchAsync = require('../../utils/catchAsync');
const service = require('./reports.service');

exports.sales = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.salesSummary(req.query) });
});

exports.orders = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.orderStats() });
});

exports.menu = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.menuPerformance(Number(req.query.limit) || 5) });
});

exports.tables = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.tableUtilization() });
});

exports.payments = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.paymentBreakdown() });
});
