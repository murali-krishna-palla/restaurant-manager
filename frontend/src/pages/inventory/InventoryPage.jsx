import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as inventoryApi from '../../services/inventory.api.js';

export default function InventoryPage() {
  const [ingredients, setIngredients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', unit: 'kg', minimum_stock: 1 });
  const [txnForm, setTxnForm] = useState({});

  const load = () => inventoryApi.getIngredients().then((res) => setIngredients(res.data.data));
  useEffect(() => { load(); }, []);

  const createIngredient = async (e) => {
    e.preventDefault();
    try {
      await inventoryApi.createIngredient(form);
      toast.success('Ingredient added');
      setForm({ name: '', unit: 'kg', minimum_stock: 1 });
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add ingredient');
    }
  };

  const submitTxn = async (ingredientId, type) => {
    const quantity = Number(txnForm[ingredientId]);
    if (!quantity || quantity <= 0) return toast.error('Enter a valid quantity');
    try {
      await inventoryApi.recordInventoryTransaction({ ingredientId, type, quantity });
      toast.success('Stock updated');
      setTxnForm({ ...txnForm, [ingredientId]: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update stock');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Inventory</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancel' : '+ Add Ingredient'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createIngredient} className="bg-white border rounded-xl p-4 mb-6 grid grid-cols-3 gap-3">
          <input
            placeholder="Ingredient name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            {['kg', 'g', 'l', 'ml', 'pcs'].map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
          <input
            type="number"
            placeholder="Minimum stock"
            required
            value={form.minimum_stock}
            onChange={(e) => setForm({ ...form, minimum_stock: Number(e.target.value) })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <button type="submit" className="col-span-3 bg-gray-900 text-white rounded-lg py-2 text-sm">
            Save Ingredient
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ingredients.map((i) => {
          const qty = Number(i.Inventory?.quantity ?? 0);
          const low = qty <= Number(i.minimum_stock);
          return (
            <div key={i.id} className={`bg-white border rounded-xl p-4 ${low ? 'border-red-300' : ''}`}>
              <div className="flex justify-between items-center mb-1">
                <p className="font-semibold">{i.name}</p>
                {low && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">LOW STOCK</span>}
              </div>
              <p className="text-sm text-gray-500 mb-3">
                {qty} {i.unit} (min {i.minimum_stock} {i.unit})
              </p>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Qty"
                  value={txnForm[i.id] || ''}
                  onChange={(e) => setTxnForm({ ...txnForm, [i.id]: e.target.value })}
                  className="w-20 border rounded-lg px-2 py-1 text-xs"
                />
                <button onClick={() => submitTxn(i.id, 'STOCK_IN')} className="text-xs bg-green-600 text-white px-2 py-1 rounded-lg">
                  Stock In
                </button>
                <button onClick={() => submitTxn(i.id, 'STOCK_OUT')} className="text-xs bg-red-600 text-white px-2 py-1 rounded-lg">
                  Stock Out
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
