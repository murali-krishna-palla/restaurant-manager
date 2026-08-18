const catchAsync = require('../../utils/catchAsync');
const service = require('./menu.service');

exports.listCategories = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.listCategories() });
});

exports.createCategory = catchAsync(async (req, res) => {
  res.status(201).json({ success: true, data: await service.createCategory(req.body) });
});

exports.listItems = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.listItems(req.query) });
});

exports.createItem = catchAsync(async (req, res) => {
  res.status(201).json({ success: true, data: await service.createItem(req.body) });
});

exports.updateItem = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.updateItem(req.params.id, req.body) });
});

exports.setItemStatus = catchAsync(async (req, res) => {
  res.json({ success: true, data: await service.setItemStatus(req.params.id, req.body.status) });
});
