const { sequelize, Ingredient, Inventory, InventoryTransaction } = require('../../models');
const { Op } = require('sequelize');
const ApiError = require('../../utils/ApiError');

exports.listIngredients = () => Ingredient.findAll({ include: [Inventory] });

exports.createIngredient = async (data) => {
  return sequelize.transaction(async (t) => {
    const ingredient = await Ingredient.create(data, { transaction: t });
    await Inventory.create({ ingredient_id: ingredient.id, quantity: 0 }, { transaction: t });
    return ingredient;
  });
};

exports.recordTransaction = async ({ ingredientId, type, quantity, reason, createdBy }) => {
  return sequelize.transaction(async (t) => {
    const ingredient = await Ingredient.findByPk(ingredientId, { transaction: t });
    if (!ingredient) throw new ApiError(404, 'Ingredient not found');

    const inventory = await Inventory.findOne({ where: { ingredient_id: ingredientId }, transaction: t });
    if (!inventory) throw new ApiError(404, 'Inventory record not found for this ingredient');

    let newQuantity = Number(inventory.quantity);
    if (type === 'STOCK_IN') newQuantity += Number(quantity);
    else if (type === 'STOCK_OUT') newQuantity -= Number(quantity);
    else if (type === 'ADJUSTMENT') newQuantity = Number(quantity);

    if (newQuantity < 0) throw new ApiError(400, 'Stock cannot go negative');

    await inventory.update({ quantity: newQuantity }, { transaction: t });

    const txn = await InventoryTransaction.create(
      { ingredient_id: ingredientId, type, quantity, reason, created_by: createdBy },
      { transaction: t }
    );

    return txn;
  });
};

exports.lowStock = async () => {
  const ingredients = await Ingredient.findAll({ include: [Inventory] });
  return ingredients.filter((i) => i.Inventory && Number(i.Inventory.quantity) <= Number(i.minimum_stock));
};

exports.history = (ingredientId) =>
  InventoryTransaction.findAll({
    where: ingredientId ? { ingredient_id: ingredientId } : {},
    order: [['created_at', 'DESC']],
  });
