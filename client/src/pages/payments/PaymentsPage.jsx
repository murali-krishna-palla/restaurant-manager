import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as billingApi from '../../services/billing.api.js';
import * as paymentsApi from '../../services/payments.api.js';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function PaymentsPage() {
  const [unpaidBills, setUnpaidBills] = useState([]);
  const [history, setHistory] = useState([]);

  const load = () => {
    billingApi.getBills().then((res) => setUnpaidBills(res.data.data.filter((b) => b.status === 'UNPAID')));
    try {
      const stored = localStorage.getItem('ordix_user');
      const user = stored ? JSON.parse(stored) : null;
      if (user && ['ADMIN', 'MANAGER'].includes(user.role)) {
        paymentsApi.getPaymentHistory().then((res) => setHistory(res.data.data)).catch(() => {});
      }
    } catch (e) {
      // ignore
    }
  };
  useEffect(() => { load(); }, []);

  const handleCash = async (billId) => {
    try {
      await paymentsApi.payCash(billId);
      toast.success('Cash payment recorded');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to record payment');
    }
  };

  const handleRazorpay = async (billId) => {
    const ok = await loadRazorpayScript();
    if (!ok) return toast.error('Failed to load Razorpay checkout');

    try {
      const { data } = await paymentsApi.createRazorpayOrder(billId);
      const { razorpayOrder, paymentId, keyId } = data.data;

      const rzp = new window.Razorpay({
        key: keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        order_id: razorpayOrder.id,
        name: 'ORDIX',
        description: 'Restaurant bill payment (Test Mode)',
        handler: async (response) => {
          try {
            await paymentsApi.verifyRazorpayPayment({
              paymentId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success('Payment verified');
            load();
          } catch (err) {
            toast.error('Payment verification failed');
          }
        },
        theme: { color: '#ea580c' },
      });
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to start payment');
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Payments</h2>

      <h3 className="text-sm font-semibold text-gray-500 mb-2">Unpaid bills</h3>
      <div className="space-y-2 mb-8">
        {unpaidBills.map((b) => (
          <div key={b.id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{b.bill_number}</p>
              <p className="text-xs text-gray-500">Total ₹{Number(b.total).toFixed(2)}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleCash(b.id)} className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg">
                Cash
              </button>
              <button onClick={() => handleRazorpay(b.id)} className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg">
                Razorpay (Test)
              </button>
            </div>
          </div>
        ))}
        {unpaidBills.length === 0 && <p className="text-sm text-gray-400">No unpaid bills.</p>}
      </div>

      <h3 className="text-sm font-semibold text-gray-500 mb-2">Payment history</h3>
      <div className="space-y-2">
        {history.map((p) => (
          <div key={p.id} className="bg-white border rounded-xl p-4 flex items-center justify-between text-sm">
            <span>{p.payment_method}</span>
            <span>₹{Number(p.amount).toFixed(2)}</span>
            <span>{p.payment_status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
