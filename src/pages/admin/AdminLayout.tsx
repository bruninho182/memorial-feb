import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  Shield, LayoutDashboard, Users, Swords, FileText, Camera, Mail, Award, LogOut,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const menuItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/soldiers', icon: Users, label: 'Pracinhas' },
  { to: '/admin/battles', icon: Swords, label: 'Batalhas' },
  { to: '/admin/documents', icon: FileText, label: 'Documentos' },
  { to: '/admin/photographs', icon: Camera, label: 'Fotografias' },
  { to: '/admin/letters', icon: Mail, label: 'Cartas' },
  { to: '/admin/characters', icon: Award, label: 'Personagens' },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-militar-900 text-pergaminho flex flex-col">
        <div className="p-4 border-b border-militar-700">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-dourado-400" />
            <span className="font-display font-bold text-dourado-300">CMS MEMORIAL</span>
          </Link>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {menuItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm ${
                  isActive ? 'bg-militar-700 text-dourado-300 font-medium' : 'hover:bg-militar-700 hover:text-dourado-300'
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-militar-700">
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm hover:text-dourado-300">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}