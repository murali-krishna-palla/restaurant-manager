import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as tablesApi from '../../services/tables.api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

const STATUSES = ['AVAILABLE', 'OCCUPIED', 'RESERVED', 'CLEANING'];

export default function TablesPage() {
  const [tables, setTables] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ table_number: '', capacity: 2, location: '' });

  const load = () => tablesApi.getTables().then((res) => setTables(res.data.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await tablesApi.createTable(form);
      toast.success('Table created');
      setForm({ table_number: '', capacity: 2, location: '' });
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create table');
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await tablesApi.updateTable(id, { status });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update table');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Tables</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancel' : '+ Add Table'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white border rounded-xl p-4 mb-6 grid grid-cols-3 gap-3">
          <input
            placeholder="Table number (e.g. T-09)"
            required
            value={form.table_number}
            onChange={(e) => setForm({ ...form, table_number: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Capacity"
            required
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            placeholder="Location (Indoor/Outdoor)"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <button type="submit" className="col-span-3 bg-gray-900 text-white rounded-lg py-2 text-sm">
            Save Table
          </button>
        </form>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {tables.map((t) => (
          <div key={t.id} className="bg-white border rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-bold">{t.table_number}</p>
              <StatusBadge status={t.status} />
            </div>
            <p className="text-xs text-gray-500 mb-3">
              {t.capacity} seats · {t.location || 'N/A'}
            </p>
            <select
              value={t.status}
              onChange={(e) => changeStatus(t.id, e.target.value)}
              className="w-full text-xs border rounded-lg px-2 py-1"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
