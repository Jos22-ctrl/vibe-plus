import { Link } from 'react-router-dom';
import { Search, Bell, MessageCircle, Moon, Sun } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useUIStore } from '../../stores/uiStore';
import { Avatar } from '../common/Avatar';

export function TopBar() {
  const { user } = useAuthStore();
  const { theme, setTheme } = useUIStore();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="flex items-center justify-between h-full px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="text-xl font-bold hidden sm:block">VIBE+</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/search"
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Search className="w-5 h-5" />
          </Link>
          
          <Link
            to="/chat"
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </Link>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative">
            <Bell className="w-5 h-5" />
          </button>

          {user && (
            <Link to={`/u/${user.username}`} className="ml-2">
              <Avatar src={user.avatar} name={user.name} size="sm" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
