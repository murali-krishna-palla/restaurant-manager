import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar.jsx';

const links = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/staff', label: 'Staff' },
  { to: '/admin/tables', label: 'Tables' },
  { to: '/admin/menu', label: 'Menu' },
  { to: '/admin/customers', label: 'Customers' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/billing', label: 'Billing' },
  { to: '/admin/payments', label: 'Payments' },
  { to: '/admin/inventory', label: 'Inventory' },
  { to: '/admin/reports', label: 'Reports' },
];

export default function AdminLayout() {
  const location = useLocation();
  return (
    <div className="flex">
      <Sidebar title="Admin Dashboard" links={links} />
      <main className="flex-1 p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.2, 0.9, 0.2, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
