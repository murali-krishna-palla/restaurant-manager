import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as menuApi from '../../services/menu.api.js';

export default function MenuPage() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    category_id: '',
    name: '',
    description: '',
    price: '',
    food_type: 'VEG',
    preparation_time: '',
  });

  const load = () => {
    menuApi.getCategories().then((res) => setCategories(res.data.data));
    menuApi.getMenuItems().then((res) => setItems(res.data.data));
  };
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await menuApi.createMenuItem(form);
      toast.success('Menu item added');
      setShowForm(false);
      setForm({ category_id: '', name: '', description: '', price: '', food_type: 'VEG', preparation_time: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add item');
    }
  };

  const toggleAvailability = async (item) => {
    await menuApi.updateMenuItem(item.id, { is_available: !item.is_available });
    load();
  };

  const archiveItem = async (item) => {
    await menuApi.setMenuItemStatus(item.id, 'ARCHIVED');
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Menu</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancel' : '+ Add Item'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white border rounded-xl p-4 mb-6 grid grid-cols-2 gap-3">
          <select
            required
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <input
            placeholder="Item name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price (₹)"
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={form.food_type}
            onChange={(e) => setForm({ ...form, food_type: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="VEG">Veg</option>
            <option value="NON_VEG">Non-Veg</option>
            <option value="VEGAN">Vegan</option>
          </select>
          <input
            type="number"
            placeholder="Prep time (min)"
            value={form.preparation_time}
            onChange={(e) => setForm({ ...form, preparation_time: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <button type="submit" className="col-span-2 bg-gray-900 text-white rounded-lg py-2 text-sm">
            Save Item
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white border rounded-xl p-4">
            <div className="flex items-center justify-between">
              <p className="font-bold">{item.name}</p>
              <span className="text-xs text-gray-400">{item.MenuCategory?.name}</span>
            </div>
            <p className="text-sm text-gray-500 my-1">{item.description}</p>
            <p className="font-semibold">₹{Number(item.price).toFixed(2)}</p>
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => toggleAvailability(item)}
                className={`text-xs px-2 py-1 rounded-lg ${item.is_available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
              >
                {item.is_available ? 'Available' : 'Unavailable'}
              </button>
              <button
                onClick={() => archiveItem(item)}
                className="text-xs px-2 py-1 rounded-lg bg-red-50 text-red-600"
              >
                Archive
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
