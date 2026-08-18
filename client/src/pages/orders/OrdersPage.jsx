import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as ordersApi from '../../services/orders.api.js';
import * as tablesApi from '../../services/tables.api.js';
import * as menuApi from '../../services/menu.api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [tables, setTables] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedFoodType, setSelectedFoodType] = useState('ALL');
  const [showForm, setShowForm] = useState(false);
  const [tableId, setTableId] = useState('');
  const [cart, setCart] = useState([]); // [{menuItemId, name, price, quantity}]

  const load = () => ordersApi.getOrders().then((res) => setOrders(res.data.data));

  useEffect(() => {
    load();
    tablesApi.getTables().then((res) => setTables(res.data.data));
    menuApi.getMenuItems({ status: 'ACTIVE' }).then((res) => setMenuItems(res.data.data));
    menuApi.getCategories().then((res) => setCategories(res.data.data)).catch(() => {});
  }, []);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItemId === item.id);
      if (existing) {
        return prev.map((c) => (c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { menuItemId: item.id, name: item.name, price: Number(item.price), quantity: 1 }];
    });
  };

  const removeFromCart = (menuItemId) => setCart((prev) => prev.filter((c) => c.menuItemId !== menuItemId));

  const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);

  const submitOrder = async () => {
    if (!tableId || cart.length === 0) {
      toast.error('Select a table and at least one item');
      return;
    }
    try {
      await ordersApi.createOrder({
        tableId,
        items: cart.map((c) => ({ menuItemId: c.menuItemId, quantity: c.quantity })),
      });
      toast.success('Order placed');
      setCart([]);
      setTableId('');
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
  };

  const advanceOrder = async (order, nextStatus) => {
    try {
      await ordersApi.updateOrderStatus(order.id, nextStatus);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update order');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Orders</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancel' : '+ New Order'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white border rounded-xl p-4 mb-6">
          <select
            value={tableId}
            onChange={(e) => setTableId(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm mb-4"
          >
            <option value="">Select table</option>
            {tables.map((t) => (
              <option key={t.id} value={t.id}>{t.table_number} ({t.status})</option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold mb-2">Menu</p>
              <div className="flex items-center gap-2 mb-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">All categories</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <select
                  value={selectedFoodType}
                  onChange={(e) => setSelectedFoodType(e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="ALL">All</option>
                  <option value="VEG">Veg</option>
                  <option value="NON_VEG">Non-Veg</option>
                  <option value="VEGAN">Vegan</option>
                </select>
              </div>
              <div className="space-y-1 max-h-64 overflow-y-auto">
                {menuItems.filter((m) => {
                  if (!m.is_available) return false;
                  if (selectedCategory && m.category_id !== selectedCategory) return false;
                  if (selectedFoodType !== 'ALL' && m.food_type !== selectedFoodType) return false;
                  return true;
                }).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => addToCart(m)}
                    className="w-full text-left text-sm border rounded-lg px-3 py-2 hover:bg-gray-50 flex justify-between"
                  >
                    <span>{m.name}</span>
                    <span>₹{Number(m.price).toFixed(2)}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-2">Cart</p>
              <div className="space-y-1 mb-3">
                {cart.map((c) => (
                  <div key={c.menuItemId} className="flex justify-between text-sm border rounded-lg px-3 py-2">
                    <span>{c.name} × {c.quantity}</span>
                    <button onClick={() => removeFromCart(c.menuItemId)} className="text-red-500 text-xs">Remove</button>
                  </div>
                ))}
              </div>
              <p className="font-semibold mb-3">Subtotal: ₹{total.toFixed(2)}</p>
              <button onClick={submitOrder} className="w-full bg-gray-900 text-white rounded-lg py-2 text-sm">
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{o.order_number} · Table {o.RestaurantTable?.table_number}</p>
              <p className="text-xs text-gray-500">
                {o.items?.length} items · ₹{Number(o.total).toFixed(2)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={o.status} />
              {o.status === 'READY' && (
                <button
                  onClick={() => advanceOrder(o, 'SERVED')}
                  className="text-xs bg-teal-600 text-white px-3 py-1.5 rounded-lg"
                >
                  Mark Served
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
