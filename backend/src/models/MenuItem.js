const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class MenuItem extends Model {}

MenuItem.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    category_id: { type: DataTypes.UUID, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    food_type: { type: DataTypes.ENUM('VEG', 'NON_VEG', 'VEGAN'), allowNull: false, defaultValue: 'VEG' },
    image_url: { type: DataTypes.STRING, allowNull: true },
    preparation_time: { type: DataTypes.INTEGER, allowNull: true }, // minutes
    is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
    status: { type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'ARCHIVED'), defaultValue: 'ACTIVE' },
  },
  { sequelize, modelName: 'MenuItem', tableName: 'menu_items' }
);

module.exports = MenuItem;
