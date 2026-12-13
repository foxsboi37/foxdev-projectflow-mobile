import { Bell, FolderKanban, LayoutDashboard, Settings, Users } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Home', icon: LayoutDashboard, exact: true },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/team', label: 'Team', icon: Users },
  { to: '/notifications', label: 'Alerts', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <div className="mobile-app-content">
        <Outlet />
      </div>
      <nav aria-label="Mobile navigation" className="mobile-bottom-nav lg:hidden">
        {navigation.map(({ to, label, icon: Icon, exact }) => {
          const active = exact
            ? pathname === to
            : pathname === to || pathname.startsWith(`${to}/`);

          return (
            <NavLink
              key={to}
              to={to}
              aria-current={active ? 'page' : undefined}
              className={`mobile-nav-item ${active ? 'mobile-nav-item-active' : ''}`}
            >
              <span className="mobile-nav-icon">
                <Icon size={18} strokeWidth={active ? 2.5 : 2} />
              </span>
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}