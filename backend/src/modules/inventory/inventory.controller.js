const catchAsync = require('../../utils/catchAsync');
const service = require('./inventory.service');

exports.listIngredients = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.listIngredients() });
});

exports.createIngredient = catchAsync(async (req, res) => {
  res.status(201).json({ success: true, data: await service.createIngredient(req.body) });
});

exports.recordTransaction = catchAsync(async (req, res) => {
  const data = await service.recordTransaction({ ...req.body, createdBy: req.user.id });
  res.status(201).json({ success: true, data });
});

exports.lowStock = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.lowStock() });
});

exports.history = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.history(req.query.ingredientId) });
});
