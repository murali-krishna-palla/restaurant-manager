import { Outlet } from 'react-router-dom';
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
  return (
    <div className="flex">
      <Sidebar title="Manager Dashboard" links={links} />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
