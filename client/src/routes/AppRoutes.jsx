import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import { roleHomePath } from './roleHome.js';

import Login from '../pages/auth/Login.jsx';

import AdminLayout from '../layouts/AdminLayout.jsx';
import ManagerLayout from '../layouts/ManagerLayout.jsx';
import StaffLayout from '../layouts/StaffLayout.jsx';
import KitchenLayout from '../layouts/KitchenLayout.jsx';
import InventoryLayout from '../layouts/InventoryLayout.jsx';

import AdminOverview from '../pages/dashboard/AdminOverview.jsx';
import ManagerOverview from '../pages/dashboard/ManagerOverview.jsx';

import TablesPage from '../pages/tables/TablesPage.jsx';
import MenuPage from '../pages/menu/MenuPage.jsx';
import CustomersPage from '../pages/customers/CustomersPage.jsx';
import OrdersPage from '../pages/orders/OrdersPage.jsx';
import KitchenDisplay from '../pages/kitchen/KitchenDisplay.jsx';
import BillingPage from '../pages/billing/BillingPage.jsx';
import PaymentsPage from '../pages/payments/PaymentsPage.jsx';
import InventoryPage from '../pages/inventory/InventoryPage.jsx';
import StaffPage from '../pages/staff/StaffPage.jsx';
import ReportsPage from '../pages/reports/ReportsPage.jsx';

function RoleHomeRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={roleHomePath[user.role] || '/login'} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<RoleHomeRedirect />} />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['ADMIN']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="staff" element={<StaffPage />} />
        <Route path="tables" element={<TablesPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="payments" element={<PaymentsPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>

      {/* Manager */}
      <Route
        path="/manager"
        element={
          <ProtectedRoute roles={['MANAGER']}>
            <ManagerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ManagerOverview />} />
        <Route path="tables" element={<TablesPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>

      {/* Front Desk: Cashier + Waiter share this layout; UI hides features by role */}
      <Route
        path="/frontdesk"
        element={
          <ProtectedRoute roles={['CASHIER', 'WAITER']}>
            <StaffLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TablesPage />} />
        <Route path="tables" element={<TablesPage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="payments" element={<PaymentsPage />} />
      </Route>

      {/* Kitchen */}
      <Route
        path="/kitchen"
        element={
          <ProtectedRoute roles={['KITCHEN']}>
            <KitchenLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<KitchenDisplay />} />
      </Route>

      {/* Inventory */}
      <Route
        path="/inventory"
        element={
          <ProtectedRoute roles={['INVENTORY']}>
            <InventoryLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<InventoryPage />} />
        <Route path="history" element={<InventoryPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
