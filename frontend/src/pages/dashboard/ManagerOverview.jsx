import { useEffect, useState } from 'react';
import Card from '../../components/Card.jsx';
import * as reportsApi from '../../services/reports.api.js';
import * as inventoryApi from '../../services/inventory.api.js';

export default function ManagerOverview() {
  const [sales, setSales] = useState(null);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    reportsApi.getSalesReport().then((res) => setSales(res.data.data));
    inventoryApi.getLowStock().then((res) => setLowStock(res.data.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Manager Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card title="Today's Revenue" value={sales ? `₹${sales.totalRevenue.toFixed(2)}` : '—'} />
        <Card title="Orders Completed" value={sales ? sales.totalOrders : '—'} />
        <Card title="Low Stock Items" value={lowStock.length} />
      </div>

      {lowStock.length > 0 && (
        <div className="bg-white border border-red-100 rounded-xl p-4">
          <h3 className="font-semibold text-red-600 mb-2">Inventory Alerts</h3>
          <ul className="text-sm space-y-1">
            {lowStock.map((i) => (
              <li key={i.id}>
                {i.name} — {i.Inventory?.quantity} {i.unit} left (min {i.minimum_stock})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
