const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class MenuCategory extends Model {}

MenuCategory.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT, allowNull: true },
    status: { type: DataTypes.ENUM('ACTIVE', 'INACTIVE'), defaultValue: 'ACTIVE' },
  },
  { sequelize, modelName: 'MenuCategory', tableName: 'menu_categories' }
);

module.exports = MenuCategory;
