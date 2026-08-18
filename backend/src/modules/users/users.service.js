const { User, Role } = require('../../models');
const ApiError = require('../../utils/ApiError');

exports.list = async () => {
  return User.findAll({ include: Role, attributes: { exclude: ['password_hash'] } });
};

exports.create = async ({ name, email, password, roleName }) => {
  const role = await Role.findOne({ where: { name: roleName } });
  if (!role) throw new ApiError(400, 'Invalid role');

  const existing = await User.findOne({ where: { email } });
  if (existing) throw new ApiError(409, 'A user with this email already exists');

  const user = await User.create({ name, email, password_hash: password, role_id: role.id });
  return { id: user.id, name: user.name, email: user.email, role: roleName };
};

exports.update = async (id, updates) => {
  const user = await User.findByPk(id);
  if (!user) throw new ApiError(404, 'User not found');

  if (updates.roleName) {
    const role = await Role.findOne({ where: { name: updates.roleName } });
    if (!role) throw new ApiError(400, 'Invalid role');
    updates.role_id = role.id;
  }
  if (updates.password) {
    updates.password_hash = updates.password;
  }

  await user.update(updates);
  return user;
};

exports.remove = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw new ApiError(404, 'User not found');
  // Soft-deactivate instead of hard delete, since users may be referenced by orders
  await user.update({ status: 'INACTIVE' });
};
