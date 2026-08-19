import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { Search } from 'lucide-react';
import { users, posts as postsApi } from '@social/supabase-client';
import { Avatar } from '../components/common/Avatar';
import { PostCard } from '../components/feed/PostCard';
import type { User, Post } from '@social/shared';

type SearchTab = 'users' | 'posts';

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('users');
  const [userResults, setUserResults] = useState<User[]>([]);
  const [postResults, setPostResults] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      if (activeTab === 'users') {
        const result = await users.search(query);
        setUserResults(result.items);
      } else {
        const result = await postsApi.search(query);
        setPostResults(result.items);
      }
    } catch {
      // Handle error
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (tab: SearchTab) => {
    setActiveTab(tab);
    if (query.trim()) handleSearch();
  };

  return (
    <AppShell>
      <div className="space-y-4">
        <div className="card">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Buscar usuarios o publicaciones..."
                className="input-field pl-10"
              />
            </div>
            <button onClick={handleSearch} className="btn-primary">
              Buscar
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleTabChange('users')}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'users'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300'
            }`}
          >
            Usuarios
          </button>
          <button
            onClick={() => handleTabChange('posts')}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'posts'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300'
            }`}
          >
            Publicaciones
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : activeTab === 'users' ? (
          <div className="space-y-2">
            {userResults.map((user) => (
              <Link
                key={user.id}
                to={`/u/${user.username}`}
                className="card flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <Avatar src={user.avatar} name={user.name} size="lg" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{user.name}</h3>
                    {user.is_verified && (
                      <span className="text-primary-500">✓</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">@{user.username}</p>
                  {user.bio && (
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{user.bio}</p>
                  )}
                </div>
              </Link>
            ))}
            {userResults.length === 0 && query && !isLoading && (
              <div className="card text-center py-12">
                <p className="text-gray-500">No se encontraron usuarios</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {postResults.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            {postResults.length === 0 && query && !isLoading && (
              <div className="card text-center py-12">
                <p className="text-gray-500">No se encontraron publicaciones</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
