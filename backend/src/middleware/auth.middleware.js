const { verifyToken } = require('../utils/jwt');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { User, Role } = require('../models');

// Verifies the JWT and attaches req.user (with role name) to the request
exports.authenticate = catchAsync(async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication token missing');
  }
  const token = header.split(' ')[1];

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired token');
  }

  const user = await User.findByPk(decoded.id, { include: Role });
  if (!user || user.status !== 'ACTIVE') {
    throw new ApiError(401, 'User no longer exists or is inactive');
  }

  req.user = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.Role.name,
  };
  next();
});
