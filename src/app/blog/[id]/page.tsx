import Link from 'next/link';
import { fetchPostById } from '../../../lib/api';

// This is the critical fix for Next.js 15: params must be awaited
export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Fetch the data
  const post = await fetchPostById(id);

  if (!post) {
    return <div className="p-10 text-center">Article not found.</div>;
  }

  return (
    <main className="max-w-4xl mx-auto py-16 px-6">
      <Link href="/" className="text-indigo-600 font-medium hover:underline">← Back to all articles</Link>
      
      <article className="mt-8">
        <h1 className="text-5xl font-extrabold text-slate-900">{post.title}</h1>
        <p className="text-slate-500 mt-4 text-lg">Category: {post.category}</p>
        
        <img 
          src={post.coverImage} 
          className="w-full h-96 object-cover rounded-3xl mt-8 shadow-lg" 
          alt={post.title} 
        />
        
        <div className="mt-10 text-lg text-slate-700 leading-relaxed max-w-none">
          {/* Using pre-wrap preserves your line breaks from the API data */}
          <div style={{ whiteSpace: 'pre-wrap' }}>{post.content}</div>
        </div>
      </article>
    </main>
  );
}