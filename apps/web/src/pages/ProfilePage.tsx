import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { Avatar } from '../components/common/Avatar';
import { PostCard } from '../components/feed/PostCard';
import { users, posts } from '@social/supabase-client';
import { useAuthStore } from '../stores/authStore';
import { Calendar, MapPin, LinkIcon } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { User, Post } from '@social/shared';
import toast from 'react-hot-toast';

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = useAuthStore();
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [username]);

  const loadProfile = async () => {
    if (!username) return;
    setIsLoading(true);
    try {
      const foundUser = await users.getByUsername(username);
      if (foundUser) {
        setProfileUser(foundUser);
        const result = await posts.getByUser(foundUser.id);
        setUserPosts(result.items);
        const following = await users.isFollowing(foundUser.id);
        setIsFollowing(following);
      }
    } catch {
      toast.error('Usuario no encontrado');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!profileUser) return;
    try {
      if (isFollowing) {
        await users.unfollow(profileUser.id);
        setFollowersCount((prev) => prev - 1);
      } else {
        await users.follow(profileUser.id);
        setFollowersCount((prev) => prev + 1);
      }
      setIsFollowing(!isFollowing);
    } catch {
      toast.error('Error al procesar la acción');
    }
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </AppShell>
    );
  }

  if (!profileUser) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <p className="text-gray-500">Usuario no encontrado</p>
        </div>
      </AppShell>
    );
  }

  const isOwnProfile = currentUser?.id === profileUser.id;

  return (
    <AppShell>
      <div className="space-y-4">
        <div className="card">
          <div className="h-48 bg-gradient-to-r from-primary-500 to-purple-500 rounded-xl -m-4 mb-4"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-20">
            <Avatar src={profileUser.avatar} name={profileUser.name} size="xl" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{profileUser.name}</h1>
                {profileUser.is_verified && (
                  <span className="text-primary-500">✓</span>
                )}
              </div>
              <p className="text-gray-500">@{profileUser.username}</p>
            </div>
            
            {!isOwnProfile && (
              <button
                onClick={handleFollow}
                className={isFollowing ? 'btn-secondary' : 'btn-primary'}
              >
                {isFollowing ? 'Siguiendo' : 'Seguir'}
              </button>
            )}
          </div>

          {profileUser.bio && (
            <p className="mt-4">{profileUser.bio}</p>
          )}

          <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Se unió en {format(new Date(profileUser.created), 'MMMM yyyy', { locale: es })}</span>
            </div>
          </div>

          <div className="flex gap-6 mt-4">
            <button className="hover:underline">
              <span className="font-bold">{userPosts.length}</span>
              <span className="text-gray-500 ml-1">Publicaciones</span>
            </button>
            <button className="hover:underline">
              <span className="font-bold">{followersCount}</span>
              <span className="text-gray-500 ml-1">Seguidores</span>
            </button>
            <button className="hover:underline">
              <span className="font-bold">{followingCount}</span>
              <span className="text-gray-500 ml-1">Siguiendo</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {userPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          
          {userPosts.length === 0 && (
            <div className="card text-center py-12">
              <p className="text-gray-500">No hay publicaciones aún</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
