const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Role extends Model {}

Role.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: {
      type: DataTypes.ENUM('ADMIN', 'MANAGER', 'CASHIER', 'WAITER', 'KITCHEN', 'INVENTORY'),
      allowNull: false,
      unique: true,
    },
  },
  { sequelize, modelName: 'Role', tableName: 'roles' }
);

module.exports = Role;
