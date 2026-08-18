import { useEffect, useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../../components/Card.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import * as reportsApi from '../../services/reports.api.js';

const toInputValue = (date) => {
  if (!date) return '';
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return '';
  return value.toISOString().slice(0, 10);
};

const getDateRange = (range) => {
  const end = new Date();
  const start = new Date();

  if (range === 'today') {
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    return { from: toInputValue(start), to: toInputValue(end) };
  }

  if (range === '7d') start.setDate(end.getDate() - 6);
  if (range === '30d') start.setDate(end.getDate() - 29);
  if (range === 'all') return { from: '', to: '' };

  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  return { from: toInputValue(start), to: toInputValue(end) };
};

export default function ReportsPage() {
  const { user } = useAuth();
  const [sales, setSales] = useState(null);
  const [orders, setOrders] = useState(null);
  const [menu, setMenu] = useState([]);
  const [tables, setTables] = useState([]);
  const [payments, setPayments] = useState([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const dailyRevenue = useMemo(() => sales?.dailyRevenue || [], [sales]);

  const loadReports = (from = dateFrom, to = dateTo) => {
    if (!user || !['ADMIN', 'MANAGER'].includes(user.role)) return;

    const params = {};
    if (from) params.from = from;
    if (to) params.to = to;

    reportsApi.getSalesReport(params).then((res) => setSales(res.data.data)).catch(() => setSales(null));
    reportsApi.getOrderStats().then((res) => setOrders(res.data.data)).catch(() => setOrders(null));
    reportsApi.getMenuPerformance().then((res) =>
      setMenu(res.data.data.map((r) => ({ name: r.menuItem?.name || 'Item', qty: Number(r.total_quantity) })))
    ).catch(() => setMenu([]));
    reportsApi.getTableUtilization().then((res) => setTables(res.data.data)).catch(() => setTables([]));
    reportsApi.getPaymentBreakdown().then((res) => setPayments(res.data.data)).catch(() => setPayments([]));
  };

  useEffect(() => {
    if (!user || !['ADMIN', 'MANAGER'].includes(user.role)) return;

    const defaultRange = getDateRange('30d');
    setDateFrom(defaultRange.from);
    setDateTo(defaultRange.to);
    loadReports(defaultRange.from, defaultRange.to);
  }, [user]);

  useEffect(() => {
    if (!user || !['ADMIN', 'MANAGER'].includes(user.role)) return;
    if (dateFrom || dateTo) loadReports(dateFrom, dateTo);
  }, [dateFrom, dateTo, user]);

  const applyQuickRange = (range) => {
    const nextRange = getDateRange(range);
    setDateFrom(nextRange.from);
    setDateTo(nextRange.to);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold">Reports & Analytics</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => applyQuickRange('today')} className="px-3 py-1.5 rounded-lg border text-sm">Today</button>
          <button onClick={() => applyQuickRange('7d')} className="px-3 py-1.5 rounded-lg border text-sm">7D</button>
          <button onClick={() => applyQuickRange('30d')} className="px-3 py-1.5 rounded-lg border text-sm">30D</button>
          <button onClick={() => applyQuickRange('all')} className="px-3 py-1.5 rounded-lg border text-sm">All</button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <label className="flex-1 text-sm text-gray-600">
          <span className="mb-1 block">From</span>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-full border rounded-lg px-3 py-2 bg-white" />
        </label>
        <label className="flex-1 text-sm text-gray-600">
          <span className="mb-1 block">To</span>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-full border rounded-lg px-3 py-2 bg-white" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card title="Total Revenue" value={sales ? `₹${Number(sales.totalRevenue || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—'} />
        <Card title="Completed Orders" value={orders ? orders.completed : '—'} />
        <Card title="Cancelled Orders" value={orders ? orders.cancelled : '—'} />
      </div>

      <div className="bg-white border rounded-xl p-4 mb-8">
        <h3 className="text-sm font-semibold text-gray-500 mb-4">Revenue by Date</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={dailyRevenue.length ? dailyRevenue : [{ date: 'No data', revenue: 0 }]}>
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis />
            <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 'Revenue']} />
            <Bar dataKey="revenue" fill="#ea580c" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white border rounded-xl p-4 mb-8">
        <h3 className="text-sm font-semibold text-gray-500 mb-4">Top Selling Items</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={menu}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="qty" fill="#ea580c" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white border rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-500 mb-3">Table Utilization</h3>
          <div className="space-y-1 text-sm">
            {tables.map((t) => (
              <div key={t.table_number} className="flex justify-between">
                <span>{t.table_number}</span>
                <span>{t.order_count} orders</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-500 mb-3">Payment Breakdown</h3>
          <div className="space-y-1 text-sm">
            {payments.map((p) => (
              <div key={p.payment_method} className="flex justify-between">
                <span>{p.payment_method}</span>
                <span>₹{Number(p.total || p.total_amount || 0).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
