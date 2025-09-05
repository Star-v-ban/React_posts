import { PostCard } from '../../entities/post/ui/PostCard';  // Импорт PostCard

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

const mockPosts: Post[] = [  
  { id: 1, title: 'Приветствие', content: 'Рад(а) приветствовать вас на моей новой странице/в моем блоге! Это мой первый пост, и я очень взволнован(а) начать делиться с вами своими мыслями, идеями и всем, что меня вдохновляет.', author: 'Аюб' },
  { id: 2, title: 'Описание курса', content: 'В этой серии мы будем рассказывать о React. Мы постараемся сделать контент максимально интересным, полезным и познавательным.', author: 'Мария' },
  { id: 3, title: 'Благодарность', content: 'Надеюсь, вам будет интересно следить за моими записями. Буду рад(а) каждому вашему комментарию и мысли!', author: 'Пётр' },
];

interface PostListProps {
  posts?: Post[];
}

export function PostList({ posts = mockPosts }: PostListProps) {
  if (posts.length === 0) return <div>Загрузка...</div>; 

  return (
    <section className="post-list">
      <h2>Посты</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </section>
  );
}
