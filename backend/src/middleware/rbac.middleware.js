const ApiError = require('../utils/ApiError');

// Usage: authorize('ADMIN', 'MANAGER')
exports.authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return next(new ApiError(403, 'You do not have permission to perform this action'));
  }
  next();
};
