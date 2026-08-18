import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Sidebar({ title, links }) {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-gray-900 text-gray-100 flex flex-col min-h-screen">
      <div className="px-6 py-5 border-b border-gray-800">
        <h1 className="text-xl font-bold text-brand-500">ORDIX</h1>
        <p className="text-xs text-gray-400 mt-1">{title}</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? 'bg-brand-600 text-white' : 'text-gray-300 hover:bg-gray-800'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-gray-800">
        <p className="text-sm font-medium">{user?.name}</p>
        <p className="text-xs text-gray-400 mb-3">{user?.role}</p>
        <button
          onClick={logout}
          className="w-full rounded-lg bg-gray-800 hover:bg-gray-700 text-sm py-2 transition"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
