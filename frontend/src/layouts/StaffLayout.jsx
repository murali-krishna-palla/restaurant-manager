import { Outlet } from 'react-router-dom';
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

  return (
    <div className="flex">
      <Sidebar title="Front Desk" links={links} />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
