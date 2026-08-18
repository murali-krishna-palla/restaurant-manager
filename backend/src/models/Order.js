const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Order extends Model {}

Order.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    order_number: { type: DataTypes.STRING, allowNull: false, unique: true },
    table_id: { type: DataTypes.UUID, allowNull: false },
    customer_id: { type: DataTypes.UUID, allowNull: true },
    created_by: { type: DataTypes.UUID, allowNull: false },
    status: {
      type: DataTypes.ENUM(
        'DRAFT',
        'PLACED',
        'CONFIRMED',
        'PREPARING',
        'READY',
        'SERVED',
        'COMPLETED',
        'CANCELLED'
      ),
      defaultValue: 'DRAFT',
    },
    special_instruction: { type: DataTypes.TEXT, allowNull: true },
    subtotal: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    tax: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    discount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    total: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  },
  { sequelize, modelName: 'Order', tableName: 'orders' }
);

module.exports = Order;
