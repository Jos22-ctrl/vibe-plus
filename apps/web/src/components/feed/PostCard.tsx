import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { posts } from '@social/supabase-client';
import { useAuthStore } from '../../stores/authStore';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Post } from '@social/shared';
import toast from 'react-hot-toast';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.is_liked || false);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [showComments, setShowComments] = useState(false);
  const { user } = useAuthStore();

  const handleLike = async () => {
    try {
      if (isLiked) {
        await posts.unlike(post.id);
        setLikesCount((prev) => prev - 1);
      } else {
        await posts.like(post.id);
        setLikesCount((prev) => prev + 1);
      }
      setIsLiked(!isLiked);
    } catch {
      toast.error('Error al procesar el like');
    }
  };

  const postUser = post.user || (post as any).expand?.user_id;

  return (
    <article className="card">
      <div className="flex items-start gap-3">
        <Link to={`/u/${postUser?.username}`}>
          <Avatar src={postUser?.avatar} name={postUser?.name || 'User'} />
        </Link>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <Link
              to={`/u/${postUser?.username}`}
              className="font-semibold hover:underline"
            >
              {postUser?.name}
            </Link>
            <span className="text-gray-500 text-sm">
              @{postUser?.username}
            </span>
            <span className="text-gray-400 text-sm">·</span>
            <span className="text-gray-500 text-sm">
              {formatDistanceToNow(new Date(post.created), { addSuffix: true, locale: es })}
            </span>
          </div>

          {post.content && (
            <p className="mt-2 whitespace-pre-wrap">{post.content}</p>
          )}

          {post.media && post.media.length > 0 && (
            <div className="mt-3 rounded-xl overflow-hidden">
              {post.media.length === 1 ? (
                <img
                  src={post.media[0]}
                  alt="Post media"
                  className="w-full h-auto max-h-96 object-cover"
                />
              ) : (
                <div className="grid grid-cols-2 gap-1">
                  {post.media.slice(0, 4).map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt={`Post media ${i + 1}`}
                      className="w-full h-48 object-cover"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 transition-colors ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm">{likesCount}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">{post.comments_count}</span>
            </button>

            <button className="flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors">
              <Share2 className="w-5 h-5" />
              <span className="text-sm">{post.shares_count}</span>
            </button>

            <button className="ml-auto text-gray-500 hover:text-primary-500 transition-colors">
              <Bookmark className="w-5 h-5" />
            </button>

            <button className="text-gray-500 hover:text-gray-700 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
