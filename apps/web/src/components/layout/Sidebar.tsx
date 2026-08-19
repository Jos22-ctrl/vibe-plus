import { Link, useLocation } from 'react-router-dom';
import { Home, User, MessageCircle, Search, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { Avatar } from '../common/Avatar';

const navItems = [
  { path: '/', icon: Home, label: 'Inicio' },
  { path: '/search', icon: Search, label: 'Buscar' },
  { path: '/chat', icon: MessageCircle, label: 'Mensajes' },
  { path: '/settings', icon: Settings, label: 'Configuración' },
];

export function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuthStore();

  return (
    <aside className="hidden lg:flex fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-col p-4">
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-500'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}

        {user && (
          <Link
            to={`/u/${user.username}`}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname.startsWith('/u/')
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-500'
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="font-medium">Mi Perfil</span>
          </Link>
        )}
      </nav>

      {user && (
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <div className="flex items-center gap-3 mb-4">
            <Avatar src={user.avatar} name={user.name} size="md" />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{user.name}</p>
              <p className="text-sm text-gray-500 truncate">@{user.username}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      )}
    </aside>
  );
}
