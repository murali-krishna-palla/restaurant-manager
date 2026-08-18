const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class RestaurantTable extends Model {}

RestaurantTable.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    table_number: { type: DataTypes.STRING, allowNull: false, unique: true },
    capacity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 2 },
    location: { type: DataTypes.STRING, allowNull: true },
    status: {
      type: DataTypes.ENUM('AVAILABLE', 'OCCUPIED', 'RESERVED', 'CLEANING'),
      defaultValue: 'AVAILABLE',
    },
  },
  { sequelize, modelName: 'RestaurantTable', tableName: 'restaurant_tables' }
);

module.exports = RestaurantTable;
