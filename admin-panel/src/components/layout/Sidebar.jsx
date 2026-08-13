import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Newspaper,
  FolderTree,
  Users,
  Settings,
  Image,
  X,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/articles", label: "Articles", icon: Newspaper },
  { to: "/categories", label: "Categories", icon: FolderTree },
  { to: "/media", label: "Media Library", icon: Image },
  { to: "/users", label: "Users", icon: Users, roles: ["superAdmin"] },
  { to: "/settings", label: "Settings", icon: Settings, roles: ["superAdmin"] },
];

export default function Sidebar({ open, onClose }) {
  const { hasRole, user } = useAuth();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-ink-950/50 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 h-screen w-64 shrink-0 bg-ink-900 text-paper flex flex-col z-40 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-ink-700 shrink-0">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl tracking-tight">Wire Desk</span>
            <span className="font-mono text-[10px] text-slate-400 uppercase">Admin</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400" aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin py-4">
          <ul className="space-y-0.5 px-3">
            {NAV.filter((item) => !item.roles || hasRole(...item.roles)).map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                      isActive
                        ? "bg-press-600 text-white"
                        : "text-slate-300 hover:bg-ink-800 hover:text-paper"
                    }`
                  }
                >
                  <item.icon size={17} strokeWidth={1.9} />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-ink-700">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-ink-700 flex items-center justify-center font-display text-sm shrink-0 overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                (user?.name || "?").charAt(0).toUpperCase()
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm truncate">{user?.name}</p>
              <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                {user?.role}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
