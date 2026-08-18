import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as usersApi from '../../services/users.api.js';

const ROLES = ['ADMIN', 'MANAGER', 'CASHIER', 'WAITER', 'KITCHEN', 'INVENTORY'];

export default function StaffPage() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', roleName: 'WAITER' });
  const [editingPasswordFor, setEditingPasswordFor] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [showTempPassword, setShowTempPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const load = () => usersApi.getUsers().then((res) => setUsers(res.data.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await usersApi.createUser(form);
      toast.success('Staff member added');
      setForm({ name: '', email: '', password: '', roleName: 'WAITER' });
      setShowForm(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add staff');
    }
  };

  const deactivate = async (id) => {
    await usersApi.deactivateUser(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Staff</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="bg-brand-600 hover:bg-brand-700 text-white text-sm px-4 py-2 rounded-lg"
        >
          {showForm ? 'Cancel' : '+ Add Staff'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white border rounded-xl p-4 mb-6 grid grid-cols-2 gap-3">
          <input
            placeholder="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <div className="relative">
            <input
              type={showTempPassword ? 'text' : 'password'}
              placeholder="Temporary password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="border rounded-lg px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowTempPassword((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500"
            >
              {showTempPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <select
            value={form.roleName}
            onChange={(e) => setForm({ ...form, roleName: e.target.value })}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <button type="submit" className="col-span-2 bg-gray-900 text-white rounded-lg py-2 text-sm">
            Save Staff Member
          </button>
        </form>
      )}

      <div className="bg-white border rounded-xl divide-y">
        {users.map((u) => (
          <div key={u.id}>
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium text-sm">{u.name}</p>
                <p className="text-xs text-gray-500">{u.email} · {u.Role?.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${u.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {u.status}
                </span>
                {u.status === 'ACTIVE' && (
                  <>
                    <button onClick={() => deactivate(u.id)} className="text-xs text-red-600">Deactivate</button>
                    <button
                      onClick={() => {
                        setEditingPasswordFor(editingPasswordFor === u.id ? null : u.id);
                        setNewPassword('');
                      }}
                      className="text-xs text-blue-600"
                    >
                      {editingPasswordFor === u.id ? 'Cancel' : 'Change Password'}
                    </button>
                  </>
                )}
              </div>
            </div>
            {editingPasswordFor === u.id && (
              <div className="px-4 pb-3">
                <div className="grid grid-cols-3 gap-2 items-center">
                  <div className="col-span-2 relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      placeholder="New password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="border rounded-lg px-3 py-2 text-sm w-full"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((s) => !s)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500"
                    >
                      {showNewPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={async () => {
                        try {
                          await usersApi.updateUser(u.id, { password: newPassword });
                          toast.success('Password updated');
                          setEditingPasswordFor(null);
                          setNewPassword('');
                          load();
                        } catch (err) {
                          toast.error(err.response?.data?.message || 'Failed to update password');
                        }
                      }}
                      className="bg-brand-600 hover:bg-brand-700 text-white text-xs px-3 py-2 rounded-lg"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
