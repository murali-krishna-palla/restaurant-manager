import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Sidebar({ title, links }) {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 flex flex-col min-h-screen" style={{ backgroundColor: 'var(--sidebar-bg)', color: 'var(--sidebar-text)' }}>
      <div className="px-6 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        <h1 className="text-xl font-extrabold text-white">ORDIX</h1>
        <p className="text-xs text-gray-300 mt-1">{title}</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 text-sm font-semibold transition ${
                isActive ? 'bg-[color:var(--color-brand-600)] text-white' : 'text-gray-200 hover:bg-white/5'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
        <p className="text-sm font-medium text-white">{user?.name}</p>
        <p className="text-xs text-gray-300 mb-3">{user?.role}</p>
        <button
          onClick={logout}
          className="w-full rounded-lg bg-white/5 hover:bg-white/7 text-sm py-2 transition text-white"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
