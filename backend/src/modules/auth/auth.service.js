const { User, Role } = require('../../models');
const { signToken } = require('../../utils/jwt');
const ApiError = require('../../utils/ApiError');

exports.login = async (email, password) => {
  const user = await User.findOne({ where: { email }, include: Role });
  if (!user) throw new ApiError(401, 'Invalid email or password');
  if (user.status !== 'ACTIVE') throw new ApiError(403, 'This account has been deactivated');

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError(401, 'Invalid email or password');

  const token = signToken({ id: user.id, role: user.Role.name });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.Role.name,
    },
  };
};

exports.me = async (userId) => {
  const user = await User.findByPk(userId, {
    include: Role,
    attributes: { exclude: ['password_hash'] },
  });
  if (!user) throw new ApiError(404, 'User not found');
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.Role.name,
    status: user.status,
  };
};
