const { sequelize, Order, OrderItem, MenuItem, RestaurantTable } = require('../../models');
const ApiError = require('../../utils/ApiError');

const TAX_RATE = 0.1; // 10% flat tax — adjust to your local rules

const generateOrderNumber = () => `ORD-${Date.now().toString().slice(-8)}`;

exports.create = async ({ tableId, customerId, items, specialInstruction, createdBy }) => {
  if (!items || items.length === 0) throw new ApiError(400, 'Order must contain at least one item');

  return sequelize.transaction(async (t) => {
    const table = await RestaurantTable.findByPk(tableId, { transaction: t });
    if (!table) throw new ApiError(404, 'Table not found');

    let subtotal = 0;
    const resolvedItems = [];
    for (const it of items) {
      const menuItem = await MenuItem.findByPk(it.menuItemId, { transaction: t });
      if (!menuItem || menuItem.status !== 'ACTIVE') {
        throw new ApiError(400, `Menu item ${it.menuItemId} is not available`);
      }
      const lineSubtotal = Number(menuItem.price) * it.quantity;
      subtotal += lineSubtotal;
      resolvedItems.push({
        menu_item_id: menuItem.id,
        quantity: it.quantity,
        unit_price: menuItem.price,
        subtotal: lineSubtotal,
        special_instruction: it.specialInstruction || null,
      });
    }

    const tax = Number((subtotal * TAX_RATE).toFixed(2));
    const total = Number((subtotal + tax).toFixed(2));

    const order = await Order.create(
      {
        order_number: generateOrderNumber(),
        table_id: tableId,
        customer_id: customerId || null,
        created_by: createdBy,
        status: 'PLACED',
        special_instruction: specialInstruction || null,
        subtotal,
        tax,
        total,
      },
      { transaction: t }
    );

    for (const item of resolvedItems) {
      await OrderItem.create({ ...item, order_id: order.id }, { transaction: t });
    }

    await table.update({ status: 'OCCUPIED' }, { transaction: t });

    return exports.getById(order.id, t);
  });
};

exports.getById = (id, transaction) =>
  Order.findByPk(id, {
    include: [
      { model: OrderItem, as: 'items', include: [{ association: 'menuItem' }] },
      RestaurantTable,
    ],
    transaction,
  });

exports.list = (filters = {}) => {
  const where = {};
  if (filters.status) where.status = filters.status;
  if (filters.tableId) where.table_id = filters.tableId;
  return Order.findAll({
    where,
    include: [{ model: OrderItem, as: 'items' }, RestaurantTable],
    order: [['created_at', 'DESC']],
  });
};

const VALID_TRANSITIONS = {
  DRAFT: ['PLACED', 'CANCELLED'],
  PLACED: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['READY', 'CANCELLED'],
  READY: ['SERVED'],
  SERVED: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: [],
};

exports.updateStatus = async (id, nextStatus) => {
  const order = await Order.findByPk(id);
  if (!order) throw new ApiError(404, 'Order not found');

  const allowed = VALID_TRANSITIONS[order.status] || [];
  if (!allowed.includes(nextStatus)) {
    throw new ApiError(400, `Cannot move order from ${order.status} to ${nextStatus}`);
  }

  await order.update({ status: nextStatus });

  if (nextStatus === 'COMPLETED') {
    const table = await RestaurantTable.findByPk(order.table_id);
    if (table) await table.update({ status: 'CLEANING' });
  }

  return order;
};
