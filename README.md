This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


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
