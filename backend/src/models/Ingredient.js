const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Ingredient extends Model {}

Ingredient.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    unit: { type: DataTypes.STRING, allowNull: false }, // kg, g, l, ml, pcs
    minimum_stock: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
    status: { type: DataTypes.ENUM('ACTIVE', 'INACTIVE'), defaultValue: 'ACTIVE' },
  },
  { sequelize, modelName: 'Ingredient', tableName: 'ingredients' }
);

module.exports = Ingredient;
