import { Header } from '../../widgets/LayoutHeader/Header';
import { Footer } from '../../widgets/LayoutFooter/Footer';
import { PostList } from '../../widgets/PostList/PostList';

export function MainLayout() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <PostList />
      </main>
      <Footer />
    </div>
  );
}