import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar.jsx';

const links = [
  { to: '/manager', label: 'Overview', end: true },
  { to: '/manager/tables', label: 'Tables' },
  { to: '/manager/menu', label: 'Menu' },
  { to: '/manager/orders', label: 'Orders' },
  { to: '/manager/inventory', label: 'Inventory' },
  { to: '/manager/reports', label: 'Reports' },
];

export default function ManagerLayout() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <Sidebar title="Manager Dashboard" links={links} />
      <main className="flex-1 min-w-0 overflow-x-hidden">
        <div className="p-6 sm:p-8 lg:p-10 max-w-[1400px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
