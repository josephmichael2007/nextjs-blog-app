# Beyond UI Journal

A modern, high-performance blogging platform built with Next.js 15, Tailwind CSS, and TypeScript.

## How to Manage Your Journals

1. Navigate to `src/lib/api.ts`.
2. Locate the `FALLBACK_POSTS` array.
3. Add a new object following this schema:

```typescript
{
  id: 'unique-id',
  title: 'Your Article Title',
  description: 'A brief summary for the grid.',
  content: `Your full journal content goes here...`,
  category: 'Category Name',
  coverImage: 'https://images.unsplash.com/your-image-url',
  createdAt: new Date().toISOString(),
  author: { 
    name: 'Author Name', 
    avatar: 'https://your-avatar-url' 
  }
}

```

## Deployment

1. Commit your changes and push to GitHub.
2. Vercel will automatically detect the push and begin building your site.
3. If the site displays the "Next.js Default Page," navigate to your Vercel Project Settings > General and ensure the Root Directory is set to `/`.
