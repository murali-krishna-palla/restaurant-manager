const catchAsync = require('../../utils/catchAsync');
const authService = require('./auth.service');

exports.login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.status(200).json({ success: true, data: result });
});

exports.me = catchAsync(async (req, res) => {
  const data = await authService.me(req.user.id);
  res.status(200).json({ success: true, data });
});
