import React, { useState } from 'react';
import { BlogPost } from '../types';
import { BookOpen, User, Calendar, ChevronLeft, ArrowRight, Tag } from 'lucide-react';

interface BlogSectionProps {
  posts: BlogPost[];
  onIncrementViews: (postId: string) => void;
  primaryTextColorClass?: string;
  bgLightColorClass?: string;
}

export default function BlogSection({
  posts,
  onIncrementViews,
  primaryTextColorClass = 'text-rose-500',
  bgLightColorClass = 'bg-rose-50'
}: BlogSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const publishedPosts = posts.filter((p) => p.status === 'published');
  
  // Extract all unique categories
  const categories = ['All', ...Array.from(new Set(publishedPosts.map((p) => p.category)))];

  const filteredPosts = activeCategory === 'All'
    ? publishedPosts
    : publishedPosts.filter((p) => p.category === activeCategory);

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    onIncrementViews(post.id);
    // Smooth scroll to blog container
    document.getElementById('blog-container')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (selectedPost) {
    return (
      <div id="blog-container" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <button
          onClick={() => setSelectedPost(null)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold ${primaryTextColorClass} ${bgLightColorClass} hover:opacity-90 transition-all mb-8`}
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Blog Posts
        </button>

        <article className="space-y-6">
          <div className="h-64 sm:h-96 w-full rounded-2xl overflow-hidden shadow-sm relative">
            <img
              src={selectedPost.coverImage}
              alt={selectedPost.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <span className={`absolute top-4 left-4 rounded-full bg-gray-950/80 px-3.5 py-1 text-xs font-bold text-white uppercase tracking-wider backdrop-blur-xs`}>
              {selectedPost.category}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-400">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {selectedPost.author}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {selectedPost.date}
            </span>
            <span>•</span>
            <span className={`font-bold ${primaryTextColorClass}`}>
              {selectedPost.views} Views
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-zinc-50 leading-tight">
            {selectedPost.title}
          </h1>

          <div className="h-px bg-gray-150 dark:bg-zinc-850"></div>

          {/* Render content paragraph-by-paragraph with dynamic Markdown indicators parsed simply */}
          <div className="prose prose-zinc dark:prose-invert max-w-none text-sm sm:text-base text-gray-600 dark:text-zinc-300 space-y-4 leading-relaxed font-sans">
            {selectedPost.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('###')) {
                return (
                  <h3 key={index} className="text-lg sm:text-xl font-bold text-gray-900 dark:text-zinc-50 mt-6 mb-2">
                    {paragraph.replace('###', '').trim()}
                  </h3>
                );
              }
              if (paragraph.startsWith('1.') || paragraph.startsWith('2.') || paragraph.startsWith('3.') || paragraph.startsWith('4.')) {
                return (
                  <div key={index} className="pl-4 border-l-2 border-gray-200 dark:border-zinc-800 my-2 font-medium">
                    {paragraph}
                  </div>
                );
              }
              return (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              );
            })}
          </div>

          <div className="h-px bg-gray-150 dark:bg-zinc-850 pt-4"></div>

          <div className="flex flex-wrap gap-2 pt-2">
            {selectedPost.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-lg bg-gray-100 dark:bg-zinc-900 px-2.5 py-1 text-xs font-bold text-gray-500 dark:text-zinc-400"
              >
                <Tag className="h-3 w-3" />
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <section id="blog" className="bg-gray-50/40 py-20 dark:bg-zinc-950/20 border-t border-gray-150 dark:border-zinc-900/60">
      <div id="blog-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${bgLightColorClass} ${primaryTextColorClass}`}>
            <BookOpen className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
            Resource Library & Guides
          </h2>
          <p className="mx-auto mt-2 text-sm text-gray-500 dark:text-zinc-400 max-w-xl">
            Insights on security compliance, format optimizations, and document processing tutorials.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                activeCategory === cat
                  ? `${bgLightColorClass} ${primaryTextColorClass} shadow-xs`
                  : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 dark:bg-zinc-900 dark:border-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid List */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-5xl mx-auto">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => handlePostClick(post)}
              className="group cursor-pointer rounded-2xl border border-gray-150 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 dark:border-zinc-900 dark:bg-zinc-950 flex flex-col justify-between"
            >
              <div>
                <div className="h-48 sm:h-56 w-full overflow-hidden relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className={`absolute top-4 right-4 rounded-full bg-gray-950/80 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider backdrop-blur-xs`}>
                    {post.category}
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-[10px] text-gray-400 font-bold block mb-1">
                    {post.date} • {post.author}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-rose-500 dark:text-zinc-100 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-gray-400 dark:text-zinc-500 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 p-5 dark:border-zinc-900 flex items-center justify-between text-xs font-bold">
                <span className={`flex items-center gap-1.5 ${primaryTextColorClass}`}>
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <span className="text-gray-400">
                  {post.views} Views
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
