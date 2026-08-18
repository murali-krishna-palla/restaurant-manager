import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import {
  HiOutlineHome,
  HiOutlineUsers,
  HiOutlineTableCells,
  HiOutlineBookOpen,
  HiOutlineUserGroup,
  HiOutlineClipboardDocumentList,
  HiOutlineBanknotes,
  HiOutlineCreditCard,
  HiOutlineCube,
  HiOutlineChartBar,
  HiOutlineArrowRightOnRectangle,
  HiOutlineSparkles,
} from 'react-icons/hi2';

const iconMap = {
  Overview: HiOutlineHome,
  Staff: HiOutlineUsers,
  Tables: HiOutlineTableCells,
  Menu: HiOutlineBookOpen,
  Customers: HiOutlineUserGroup,
  Orders: HiOutlineClipboardDocumentList,
  Billing: HiOutlineBanknotes,
  Payments: HiOutlineCreditCard,
  Inventory: HiOutlineCube,
  Reports: HiOutlineChartBar,
};

export default function Sidebar({ title, links }) {
  const { user, logout } = useAuth();

  return (
    <aside
      className="w-[260px] flex flex-col min-h-screen sticky top-0"
      style={{ backgroundColor: 'var(--sidebar-bg)' }}
    >
      {/* Brand */}
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <HiOutlineSparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-none">ORDIX</h1>
            <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{title}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto pb-4">
        {links.map((link) => {
          const Icon = iconMap[link.label] || HiOutlineHome;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500/90 to-orange-600/90 text-white shadow-md shadow-orange-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0 opacity-90" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="px-3 pb-5 pt-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-3 px-2 py-2 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-sm font-semibold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-[11px] text-slate-400 capitalize">{user?.role?.toLowerCase()}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white text-sm py-2.5 transition-colors duration-200"
        >
          <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}
