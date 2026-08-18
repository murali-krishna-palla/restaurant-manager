const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class InventoryTransaction extends Model {}

InventoryTransaction.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    ingredient_id: { type: DataTypes.UUID, allowNull: false },
    type: { type: DataTypes.ENUM('STOCK_IN', 'STOCK_OUT', 'ADJUSTMENT'), allowNull: false },
    quantity: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    reason: { type: DataTypes.STRING, allowNull: true },
    created_by: { type: DataTypes.UUID, allowNull: false },
  },
  { sequelize, modelName: 'InventoryTransaction', tableName: 'inventory_transactions' }
);

module.exports = InventoryTransaction;
