import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import * as kitchenApi from '../../services/kitchen.api.js';
import { getSocket } from '../../services/socket.js';

const NEXT_LABEL = { PLACED: 'Start Preparing', CONFIRMED: 'Start Preparing', PREPARING: 'Mark Ready' };

export default function KitchenDisplay() {
  const [orders, setOrders] = useState([]);

  const load = () =>
    kitchenApi.getActiveKitchenOrders().then((res) => {
      const nextOrders = Array.from(new Map((res.data.data || []).map((order) => [order.id, order])).values());
      setOrders(nextOrders);
    });

  useEffect(() => {
    load();
    const socket = getSocket();
    if (!socket) return;

    const onNew = () => load();
    const onUpdate = () => load();

    socket.on('order:new', onNew);
    socket.on('order:statusUpdated', onUpdate);

    return () => {
      socket.off('order:new', onNew);
      socket.off('order:statusUpdated', onUpdate);
    };
  }, []);

  const advance = async (id) => {
    try {
      await kitchenApi.advanceKitchenOrder(id);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update order');
    }
  };

  const columns = ['PLACED', 'CONFIRMED', 'PREPARING', 'READY'];
  const uniqueOrders = Array.from(new Map(orders.map((order) => [order.id, order])).values());

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Kitchen Display</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((col) => (
          <div key={col}>
            <h3 className="text-sm font-bold text-gray-500 mb-3">{col}</h3>
            <div className="space-y-3">
              {uniqueOrders.filter((o) => o.status === col).map((o) => (
                <div key={o.id} className="bg-white border rounded-xl p-4">
                  <p className="font-semibold">{o.order_number} · Table {o.RestaurantTable?.table_number}</p>
                  <ul className="text-sm text-gray-600 my-2 space-y-0.5">
                    {o.items?.map((it) => (
                      <li key={it.id}>{it.quantity} × {it.menuItem?.name}</li>
                    ))}
                  </ul>
                  {o.special_instruction && (
                    <p className="text-xs italic text-gray-400 mb-2">"{o.special_instruction}"</p>
                  )}
                  {NEXT_LABEL[col] && (
                    <button
                      onClick={() => advance(o.id)}
                      className="w-full text-xs bg-brand-600 text-white rounded-lg py-2"
                    >
                      {NEXT_LABEL[col]}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
