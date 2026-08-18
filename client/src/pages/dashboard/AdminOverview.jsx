import { useEffect, useState } from 'react';
import Card from '../../components/Card.jsx';
import * as reportsApi from '../../services/reports.api.js';
import {
  HiOutlineCurrencyRupee,
  HiOutlineClipboardDocumentCheck,
  HiOutlineChartBar,
  HiOutlineCheckCircle,
} from 'react-icons/hi2';

export default function AdminOverview() {
  const [sales, setSales] = useState(null);
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    reportsApi.getSalesReport().then((res) => setSales(res.data.data)).catch(() => {});
    reportsApi.getOrderStats().then((res) => setOrders(res.data.data)).catch(() => {});
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h2 className="page-title">Admin Overview</h2>
        <p className="page-subtitle">
          Real-time snapshot of revenue, orders and performance
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        <Card
          title="Total Revenue"
          value={sales ? `₹${Number(sales.totalRevenue).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : '—'}
          icon={<HiOutlineCurrencyRupee className="w-5 h-5" />}
        />
        <Card
          title="Completed Orders"
          value={sales ? sales.totalOrders : '—'}
          icon={<HiOutlineClipboardDocumentCheck className="w-5 h-5" />}
        />
        <Card
          title="Avg Order Value"
          value={sales ? `₹${sales.avgOrderValue}` : '—'}
          icon={<HiOutlineChartBar className="w-5 h-5" />}
        />
        <Card
          title="Order Outcomes"
          value={orders ? `${orders.completed} done` : '—'}
          sub={orders ? `${orders.cancelled} cancelled · ${orders.total} total` : ''}
          icon={<HiOutlineCheckCircle className="w-5 h-5" />}
        />
      </div>

      <div className="mt-10 rounded-2xl bg-white border border-black/[0.04] shadow-premium-sm p-6 sm:p-8">
        <h3 className="text-sm font-semibold text-slate-900 mb-2">Quick tip</h3>
        <p className="text-sm text-slate-500 leading-relaxed max-w-2xl">
          Use the sidebar to manage staff, tables, menu, orders, billing, payments, inventory and detailed reports.
          Everything stays in sync across roles in real time.
        </p>
      </div>
    </div>
  );
}
