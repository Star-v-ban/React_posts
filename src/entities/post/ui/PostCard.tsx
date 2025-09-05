interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="post-card">
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <small>Автор: {post.author}</small>
    </article>
  );
}