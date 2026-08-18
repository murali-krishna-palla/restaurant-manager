import { useEffect, useState } from 'react';
import Card from '../../components/Card.jsx';
import * as reportsApi from '../../services/reports.api.js';

export default function AdminOverview() {
  const [sales, setSales] = useState(null);
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    reportsApi.getSalesReport().then((res) => setSales(res.data.data));
    reportsApi.getOrderStats().then((res) => setOrders(res.data.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Total Revenue" value={sales ? `₹${sales.totalRevenue.toFixed(2)}` : '—'} />
        <Card title="Total Orders (completed)" value={sales ? sales.totalOrders : '—'} />
        <Card title="Avg Order Value" value={sales ? `₹${sales.avgOrderValue}` : '—'} />
        <Card
          title="Order Outcomes"
          value={orders ? `${orders.completed} completed` : '—'}
          sub={orders ? `${orders.cancelled} cancelled / ${orders.total} total` : ''}
        />
      </div>
      <p className="text-sm text-gray-500 mt-8">
        Use the sidebar to manage staff, tables, menu, orders, billing, payments, inventory, and reports.
      </p>
    </div>
  );
}
