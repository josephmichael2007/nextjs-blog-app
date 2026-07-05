'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BlogPost } from '../types/blog';

interface BlogGridProps {
  initialPosts: BlogPost[];
}

export default function BlogGrid({ initialPosts }: BlogGridProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {initialPosts.map((post) => (
          <Link key={post.id} href={`/blog/${post.id}`} className="group flex flex-col h-full bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
            <div className="relative w-full aspect-video bg-slate-100 overflow-hidden">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
              <span className="absolute top-4 left-4 bg-white/90 text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-md">{post.category}</span>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-slate-900">{post.title}</h2>
              <p className="text-sm text-slate-500 mt-2">{post.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}