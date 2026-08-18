import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function StaffLayout() {
  const { user } = useAuth();

  const links = [
    { to: '/frontdesk', label: 'Tables', end: true },
    { to: '/frontdesk/orders', label: 'Orders' },
    { to: '/frontdesk/customers', label: 'Customers' },
    ...(user?.role === 'CASHIER'
      ? [
          { to: '/frontdesk/billing', label: 'Billing' },
          { to: '/frontdesk/payments', label: 'Payments' },
        ]
      : []),
  ];

  const location = useLocation();
  return (
    <div className="flex">
      <Sidebar title="Front Desk" links={links} />
      <main className="flex-1 p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.28 }}>
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
