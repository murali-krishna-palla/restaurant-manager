require('dotenv').config();
const sequelize = require('../config/database');
const { Role, User, RestaurantTable, MenuCategory, MenuItem, Ingredient, Inventory } = require('../models');

const ROLE_NAMES = ['ADMIN', 'MANAGER', 'CASHIER', 'WAITER', 'KITCHEN', 'INVENTORY'];

async function seed() {
  await sequelize.authenticate();
  await sequelize.sync();

  // Roles
  const roles = {};
  for (const name of ROLE_NAMES) {
    const [role] = await Role.findOrCreate({ where: { name } });
    roles[name] = role;
  }

  // Admin user
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@ordix.local';
  const existingAdmin = await User.findOne({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await User.create({
      name: 'Restaurant Admin',
      email: adminEmail,
      password_hash: process.env.SEED_ADMIN_PASSWORD || 'Admin@12345',
      role_id: roles.ADMIN.id,
    });
    console.log(`Admin user created: ${adminEmail}`);
  }

  // Sample tables
  const tableCount = await RestaurantTable.count();
  if (tableCount === 0) {
    await RestaurantTable.bulkCreate(
      Array.from({ length: 8 }, (_, i) => ({
        table_number: `T-${String(i + 1).padStart(2, '0')}`,
        capacity: i % 2 === 0 ? 4 : 2,
        location: i < 4 ? 'Indoor' : 'Outdoor',
      }))
    );
    console.log('Sample tables created');
  }

  // Sample menu
  const categoryCount = await MenuCategory.count();
  if (categoryCount === 0) {
    const mainCourse = await MenuCategory.create({ name: 'Main Course', description: 'Hearty main dishes' });
    const starters = await MenuCategory.create({ name: 'Starters', description: 'Appetizers' });
    const beverages = await MenuCategory.create({ name: 'Beverages', description: 'Drinks' });

    await MenuItem.bulkCreate([
      {
        category_id: mainCourse.id,
        name: 'Chicken Biryani',
        description: 'Traditional chicken biryani',
        price: 280,
        food_type: 'NON_VEG',
        preparation_time: 25,
      },
      {
        category_id: starters.id,
        name: 'Paneer 65',
        description: 'Spicy fried paneer starter',
        price: 180,
        food_type: 'VEG',
        preparation_time: 15,
      },
      {
        category_id: beverages.id,
        name: 'Lime Soda',
        description: 'Fresh lime soda',
        price: 60,
        food_type: 'VEG',
        preparation_time: 5,
      },
    ]);
    console.log('Sample menu created');
  }

  // Sample ingredients
  const ingredientCount = await Ingredient.count();
  if (ingredientCount === 0) {
    const names = [
      { name: 'Rice', unit: 'kg', minimum_stock: 5 },
      { name: 'Chicken', unit: 'kg', minimum_stock: 5 },
      { name: 'Paneer', unit: 'kg', minimum_stock: 3 },
      { name: 'Oil', unit: 'l', minimum_stock: 5 },
      { name: 'Tomato', unit: 'kg', minimum_stock: 3 },
      { name: 'Spices', unit: 'kg', minimum_stock: 1 },
    ];
    for (const n of names) {
      const ing = await Ingredient.create(n);
      await Inventory.create({ ingredient_id: ing.id, quantity: n.minimum_stock * 5 });
    }
    console.log('Sample ingredients + stock created');
  }

  console.log('Seed complete.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
