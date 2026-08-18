import { Outlet } from 'react-router-dom';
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
  return (
    <div className="flex">
      <Sidebar title="Admin Dashboard" links={links} />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
