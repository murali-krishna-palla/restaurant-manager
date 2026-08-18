import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';

const links = [{ to: '/kitchen', label: 'Kitchen Display', end: true }];

export default function KitchenLayout() {
  return (
    <div className="flex">
      <Sidebar title="Kitchen Display System" links={links} />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
