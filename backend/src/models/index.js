const sequelize = require('../config/database');

const Role = require('./Role');
const User = require('./User');
const RestaurantTable = require('./RestaurantTable');
const Customer = require('./Customer');
const MenuCategory = require('./MenuCategory');
const MenuItem = require('./MenuItem');
const Order = require('./Order');
const OrderItem = require('./OrderItem');
const Bill = require('./Bill');
const Payment = require('./Payment');
const Ingredient = require('./Ingredient');
const Inventory = require('./Inventory');
const InventoryTransaction = require('./InventoryTransaction');

// Role <-> User
Role.hasMany(User, { foreignKey: 'role_id' });
User.belongsTo(Role, { foreignKey: 'role_id' });

// MenuCategory <-> MenuItem
MenuCategory.hasMany(MenuItem, { foreignKey: 'category_id' });
MenuItem.belongsTo(MenuCategory, { foreignKey: 'category_id' });

// Table / Customer / User <-> Order
RestaurantTable.hasMany(Order, { foreignKey: 'table_id' });
Order.belongsTo(RestaurantTable, { foreignKey: 'table_id' });

Customer.hasMany(Order, { foreignKey: 'customer_id' });
Order.belongsTo(Customer, { foreignKey: 'customer_id' });

User.hasMany(Order, { foreignKey: 'created_by' });
Order.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

// Order <-> OrderItem <-> MenuItem
Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

MenuItem.hasMany(OrderItem, { foreignKey: 'menu_item_id' });
OrderItem.belongsTo(MenuItem, { foreignKey: 'menu_item_id', as: 'menuItem' });

// Order <-> Bill <-> Payment
Order.hasOne(Bill, { foreignKey: 'order_id' });
Bill.belongsTo(Order, { foreignKey: 'order_id' });

Bill.hasMany(Payment, { foreignKey: 'bill_id', as: 'payments' });
Payment.belongsTo(Bill, { foreignKey: 'bill_id' });

// Ingredient <-> Inventory <-> InventoryTransaction
Ingredient.hasOne(Inventory, { foreignKey: 'ingredient_id' });
Inventory.belongsTo(Ingredient, { foreignKey: 'ingredient_id' });

Ingredient.hasMany(InventoryTransaction, { foreignKey: 'ingredient_id' });
InventoryTransaction.belongsTo(Ingredient, { foreignKey: 'ingredient_id' });

module.exports = {
  sequelize,
  Role,
  User,
  RestaurantTable,
  Customer,
  MenuCategory,
  MenuItem,
  Order,
  OrderItem,
  Bill,
  Payment,
  Ingredient,
  Inventory,
  InventoryTransaction,
};
