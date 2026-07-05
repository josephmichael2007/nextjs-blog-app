import { fetchAllPosts } from '../lib/api';
import BlogGrid from '../components/BlogGrid';

export default async function HomePage() {
  const posts = await fetchAllPosts();

  return (
    <main className="min-h-screen">
      <BlogGrid initialPosts={posts} />
    </main>
  );
}