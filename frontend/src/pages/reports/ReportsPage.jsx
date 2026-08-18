import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../../components/Card.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import * as reportsApi from '../../services/reports.api.js';

export default function ReportsPage() {
  const { user } = useAuth();
  const [sales, setSales] = useState(null);
  const [orders, setOrders] = useState(null);
  const [menu, setMenu] = useState([]);
  const [tables, setTables] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    if (!user) return;
    // Reports are restricted to ADMIN and MANAGER
    if (!['ADMIN', 'MANAGER'].includes(user.role)) return;

    reportsApi.getSalesReport().then((res) => setSales(res.data.data)).catch(() => {});
    reportsApi.getOrderStats().then((res) => setOrders(res.data.data)).catch(() => {});
    reportsApi.getMenuPerformance().then((res) =>
      setMenu(res.data.data.map((r) => ({ name: r.menuItem?.name || 'Item', qty: Number(r.total_quantity) })))
    ).catch(() => {});
    reportsApi.getTableUtilization().then((res) => setTables(res.data.data)).catch(() => {});
    reportsApi.getPaymentBreakdown().then((res) => setPayments(res.data.data)).catch(() => {});
  }, [user]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Reports & Analytics</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card title="Total Revenue" value={sales ? `₹${sales.totalRevenue.toFixed(2)}` : '—'} />
        <Card title="Completed Orders" value={orders ? orders.completed : '—'} />
        <Card title="Cancelled Orders" value={orders ? orders.cancelled : '—'} />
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
