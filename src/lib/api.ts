import { BlogPost } from '../types/blog';

// We ignore the API_URL to keep everything local and stable
const FALLBACK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Mastering Component Layouts in Next.js 15',
    description: 'Learn how to construct fluid layouts, control layout shifts, and handle high-performance asset distribution patterns seamlessly.',
    content: 'A deep dive into architecture and performance structures...',
    category: 'Engineering',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    createdAt: new Date().toISOString(),
    author: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: '2',
    title: 'Designing Beyond UI Component Libraries',
    description: 'Why relying purely on pre-built design systems might limit creative system architecture, and how to build your own fluid custom solutions.',
    content: 'Unlocking bespoke frontend design possibilities...',
    category: 'Design',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    createdAt: new Date().toISOString(),
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: '3',
    title: 'Optimizing Core Web Vitals for Production Platforms',
    description: 'An actionable roadmap for maximizing rendering grades, improving interactive times, and achieving pristine performance audits.',
    content: 'Maximizing metrics and reducing browser asset weight...',
    category: 'Performance',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    createdAt: new Date().toISOString(),
    author: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80'
    }
  }
];

export async function fetchAllPosts(): Promise<BlogPost[]> {
  return FALLBACK_POSTS;
}

export async function fetchPostById(id: string): Promise<BlogPost> {
  const post = FALLBACK_POSTS.find(p => p.id === id);
  if (!post) throw new Error('Post not found');
  return post;
}