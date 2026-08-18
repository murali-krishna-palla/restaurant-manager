import { useEffect, useState } from 'react';
import Card from '../../components/Card.jsx';
import * as reportsApi from '../../services/reports.api.js';
import * as inventoryApi from '../../services/inventory.api.js';
import {
  HiOutlineCurrencyRupee,
  HiOutlineClipboardDocumentCheck,
  HiOutlineExclamationTriangle,
} from 'react-icons/hi2';

export default function ManagerOverview() {
  const [sales, setSales] = useState(null);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    reportsApi.getSalesReport().then((res) => setSales(res.data.data)).catch(() => {});
    inventoryApi.getLowStock().then((res) => setLowStock(res.data.data)).catch(() => {});
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h2 className="page-title">Manager Overview</h2>
        <p className="page-subtitle">Today’s performance and inventory alerts</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-8">
        <Card
          title="Today's Revenue"
          value={sales ? `₹${Number(sales.totalRevenue).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : '—'}
          icon={<HiOutlineCurrencyRupee className="w-5 h-5" />}
        />
        <Card
          title="Orders Completed"
          value={sales ? sales.totalOrders : '—'}
          icon={<HiOutlineClipboardDocumentCheck className="w-5 h-5" />}
        />
        <Card
          title="Low Stock Items"
          value={lowStock.length}
          icon={<HiOutlineExclamationTriangle className="w-5 h-5" />}
        />
      </div>

      {lowStock.length > 0 && (
        <div className="rounded-2xl bg-white border border-red-100/80 shadow-premium-sm overflow-hidden">
          <div className="px-5 py-3.5 bg-red-50/80 border-b border-red-100 flex items-center gap-2">
            <HiOutlineExclamationTriangle className="w-4 h-4 text-red-600" />
            <h3 className="text-sm font-semibold text-red-700">Inventory Alerts</h3>
          </div>
          <ul className="divide-y divide-slate-100">
            {lowStock.map((i) => (
              <li key={i.id} className="px-5 py-3.5 text-sm flex items-center justify-between gap-4">
                <span className="font-medium text-slate-800">{i.name}</span>
                <span className="text-slate-500 text-xs">
                  {i.Inventory?.quantity} {i.unit} left
                  <span className="text-slate-400"> · min {i.minimum_stock}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
