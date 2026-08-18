const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Inventory extends Model {}

Inventory.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    ingredient_id: { type: DataTypes.UUID, allowNull: false, unique: true },
    quantity: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
  },
  { sequelize, modelName: 'Inventory', tableName: 'inventory' }
);

module.exports = Inventory;
