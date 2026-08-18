import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';

const links = [
  { to: '/inventory', label: 'Stock', end: true },
  { to: '/inventory/history', label: 'History' },
];

export default function InventoryLayout() {
  return (
    <div className="flex">
      <Sidebar title="Inventory Workspace" links={links} />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
