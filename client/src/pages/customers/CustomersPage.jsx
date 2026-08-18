import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as customersApi from '../../services/customers.api.js';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });

  const load = () => customersApi.getCustomers().then((res) => setCustomers(res.data.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await customersApi.createCustomer(form);
      toast.success('Customer registered');
      setForm({ name: '', phone: '', email: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to register customer');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Customers</h2>

      <form onSubmit={handleCreate} className="bg-white border rounded-xl p-4 mb-6 grid grid-cols-3 gap-3">
        <input
          placeholder="Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <button type="submit" className="col-span-3 bg-gray-900 text-white rounded-lg py-2 text-sm">
          Register Customer
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((c) => (
          <div key={c.id} className="bg-white border rounded-xl p-4">
            <p className="font-semibold">{c.name}</p>
            <p className="text-xs text-gray-500">{c.phone}</p>
            <p className="text-xs text-gray-500">{c.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
