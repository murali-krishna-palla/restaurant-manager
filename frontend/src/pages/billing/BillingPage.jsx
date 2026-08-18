import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as ordersApi from '../../services/orders.api.js';
import * as billingApi from '../../services/billing.api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function BillingPage() {
  const [servedOrders, setServedOrders] = useState([]);
  const [bills, setBills] = useState([]);

  const load = () => {
    ordersApi.getOrders({ status: 'SERVED' }).then((res) => setServedOrders(res.data.data));
    billingApi.getBills().then((res) => setBills(res.data.data));
  };
  useEffect(() => { load(); }, []);

  const generate = async (orderId) => {
    try {
      await billingApi.generateBill(orderId);
      toast.success('Bill generated');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate bill');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Billing</h2>

      <h3 className="text-sm font-semibold text-gray-500 mb-2">Orders ready to bill</h3>
      <div className="space-y-2 mb-8">
        {servedOrders.map((o) => (
          <div key={o.id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{o.order_number} · Table {o.RestaurantTable?.table_number}</p>
              <p className="text-xs text-gray-500">₹{Number(o.total).toFixed(2)}</p>
            </div>
            <button
              onClick={() => generate(o.id)}
              className="text-xs bg-gray-900 text-white px-3 py-1.5 rounded-lg"
            >
              Generate Bill
            </button>
          </div>
        ))}
        {servedOrders.length === 0 && <p className="text-sm text-gray-400">No orders awaiting billing.</p>}
      </div>

      <h3 className="text-sm font-semibold text-gray-500 mb-2">All bills</h3>
      <div className="space-y-2">
        {bills.map((b) => (
          <div key={b.id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{b.bill_number}</p>
              <p className="text-xs text-gray-500">
                Subtotal ₹{Number(b.subtotal).toFixed(2)} · Tax ₹{Number(b.tax).toFixed(2)} · Total ₹{Number(b.total).toFixed(2)}
              </p>
            </div>
            <StatusBadge status={b.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
