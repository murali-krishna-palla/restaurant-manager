const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class OrderItem extends Model {}

OrderItem.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    order_id: { type: DataTypes.UUID, allowNull: false },
    menu_item_id: { type: DataTypes.UUID, allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    unit_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    special_instruction: { type: DataTypes.STRING, allowNull: true },
    status: {
      type: DataTypes.ENUM('NEW', 'CONFIRMED', 'PREPARING', 'READY', 'SERVED', 'CANCELLED'),
      defaultValue: 'NEW',
    },
  },
  { sequelize, modelName: 'OrderItem', tableName: 'order_items' }
);

module.exports = OrderItem;
