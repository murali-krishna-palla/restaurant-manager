import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar.jsx';

const links = [{ to: '/kitchen', label: 'Kitchen Display', end: true }];

export default function KitchenLayout() {
  const location = useLocation();
  return (
    <div className="flex">
      <Sidebar title="Kitchen Display System" links={links} />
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
