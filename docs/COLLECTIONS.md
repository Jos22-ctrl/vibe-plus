# Colecciones de PocketBase

## 1. users (extiende auth nativo)
Campos adicionales:
- `name` (text, required)
- `username` (text, required, unique)
- `avatar` (file)
- `bio` (text)
- `website` (url)
- `is_private` (bool, default: false)
- `is_verified` (bool, default: false)
- `last_active` (date)

## 2. posts
- `user_id` (relation → users, required)
- `content` (text)
- `media` (file, multi)
- `media_type` (select: image, video, gallery, text)
- `visibility` (select: public, followers, private)
- `likes_count` (number, default: 0)
- `comments_count` (number, default: 0)
- `shares_count` (number, default: 0)
- `is_pinned` (bool, default: false)

## 3. comments
- `post_id` (relation → posts, required)
- `user_id` (relation → users, required)
- `parent_id` (relation → comments)
- `content` (text, required)
- `likes_count` (number, default: 0)

## 4. likes
- `user_id` (relation → users, required)
- `post_id` (relation → posts)
- `comment_id` (relation → comments)

## 5. follows
- `follower_id` (relation → users, required)
- `following_id` (relation → users, required)

## 6. conversations
- `type` (select: direct, group)
- `name` (text)
- `avatar` (file)
- `last_message_text` (text)
- `last_message_at` (date)
- `last_message_by` (relation → users)

## 7. conversation_participants
- `conversation_id` (relation → conversations, required)
- `user_id` (relation → users, required)
- `role` (select: admin, member)
- `joined_at` (date)
- `last_read_at` (date)
- `is_muted` (bool)
- `is_pinned` (bool)

## 8. messages
- `conversation_id` (relation → conversations, required)
- `sender_id` (relation → users, required)
- `content` (text)
- `media` (file)
- `media_type` (select: image, video, audio, file)
- `reply_to_id` (relation → messages)
- `is_edited` (bool)
- `is_deleted` (bool)
- `read_by` (json)

## 9. stories
- `user_id` (relation → users, required)
- `media` (file, required)
- `media_type` (select: image, video)
- `caption` (text)
- `link_url` (url)
- `views_count` (number, default: 0)
- `expires_at` (date, required)

## 10. story_views
- `story_id` (relation → stories, required)
- `user_id` (relation → users, required)
- `viewed_at` (date)

## 11. notifications
- `user_id` (relation → users, required)
- `actor_id` (relation → users, required)
- `type` (select: like, comment, follow, mention, message, story_reply)
- `post_id` (relation → posts)
- `comment_id` (relation → comments)
- `message` (text)
- `is_read` (bool, default: false)

## 12. bookmarks
- `user_id` (relation → users, required)
- `post_id` (relation → posts, required)
