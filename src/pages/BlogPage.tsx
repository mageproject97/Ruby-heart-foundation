import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  PlusCircle,
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Trash2,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useBlog } from '../context/BlogContext';
import { BlogPost, BlogCategory } from '../types/blog';
import CreatePostModal from '../components/CreatePostModal';
import BlogPostReaderModal from '../components/BlogPostReaderModal';
import { PageId } from '../components/Navbar';

interface BlogPageProps {
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

const CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Healthcare',
  'Education',
  'Community Relief',
  'Women & Youth',
  'Stories of Hope',
];

export const BlogPage: React.FC<BlogPageProps> = ({
  onNavigate,
  onOpenDonateModal,
}) => {
  const { posts, deletePost, likePost } = useBlog();

  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  // Filter posts based on category and search
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20">
      {/* ────────────────────────────────────────────────────────
          PAGE HERO & BREADCRUMB
      ──────────────────────────────────────────────────────── */}
      <section className="bg-[#FBF1E6] py-14 sm:py-20 border-b border-[#6B1425]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#B5485D] mb-4">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#6B1425] transition-colors"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#3A2A2D]/60 font-semibold">Stories & Blog</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-[#6B1425] text-balance"
          >
            Heartbeats & Field Stories
          </motion.h1>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#3A2A2D]/80 leading-relaxed">
            Read first-hand accounts from our medical clinics, classroom desks, and community relief convoys. Real testimonies of compassion in action.
          </p>

          {/* Prominent Write & Post Story Action */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-sm font-semibold shadow-md transition-all active:scale-95 group"
            >
              <PlusCircle className="w-4 h-4 text-[#E8C9B8] group-hover:rotate-90 transition-transform duration-300" />
              <span>Write & Post a Story</span>
            </button>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          FILTER CONTROLS & SEARCH BAR
      ──────────────────────────────────────────────────────── */}
      <section className="py-8 bg-[#FFF9F2] border-b border-[#6B1425]/10 sticky top-[72px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Category Segmented Control Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-[#FBF1E6] rounded-xl border border-[#6B1425]/15 overflow-x-auto max-w-full">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#6B1425] text-[#FFF9F2] shadow-sm'
                      : 'text-[#3A2A2D]/75 hover:text-[#6B1425]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3A2A2D]/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-[#6B1425]/20 text-xs text-[#3A2A2D] placeholder-[#3A2A2D]/40 focus:outline-none focus:border-[#6B1425]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          STORIES GRID
      ──────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="py-20 text-center space-y-4 max-w-md mx-auto">
              <BookOpen className="w-12 h-12 text-[#6B1425]/30 mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-[#6B1425]">
                No Stories Found
              </h3>
              <p className="text-sm text-[#3A2A2D]/70">
                We couldn&apos;t find any stories matching your current filter. Try adjusting your search query or publish a new post!
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#6B1425] underline pt-2"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, idx) => (
                <article
                  key={post.id}
                  className="bg-[#FBF1E6] rounded-3xl overflow-hidden border border-[#6B1425]/15 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    {/* Featured Image */}
                    <div
                      onClick={() => setReadingPost(post)}
                      className="relative h-52 sm:h-56 overflow-hidden cursor-pointer bg-stone-100"
                    >
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 bg-[#6B1425]/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-semibold text-[#FFF9F2]">
                        {post.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7 space-y-3">
                      {/* Zero-Pill Clean Metadata */}
                      <div className="flex items-center gap-2 text-[11px] text-[#3A2A2D]/60 font-medium">
                        <span>{post.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTimeMinutes} min read</span>
                      </div>

                      <h3
                        onClick={() => setReadingPost(post)}
                        className="font-serif text-2xl font-bold text-[#6B1425] group-hover:text-[#4A0E1A] transition-colors cursor-pointer leading-snug line-clamp-2"
                      >
                        {post.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#3A2A2D]/80 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Footer & Actions */}
                  <div className="p-6 sm:p-7 pt-0">
                    <div className="pt-4 border-t border-[#6B1425]/10 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-[#3A2A2D]">
                        <span className="font-semibold text-[#6B1425]">
                          {post.authorName}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Like button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            likePost(post.id);
                          }}
                          className="flex items-center gap-1 text-xs text-[#6B1425] hover:text-[#B5485D] transition-colors"
                          title="Heart this story"
                        >
                          <Heart className="w-3.5 h-3.5 fill-current text-[#B5485D]" />
                          <span className="tabular-nums font-semibold">{post.likesCount}</span>
                        </button>

                        {/* Read Link */}
                        <button
                          onClick={() => setReadingPost(post)}
                          className="text-xs font-semibold text-[#6B1425] group-hover:text-[#B5485D] inline-flex items-center gap-1 transition-colors"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>

                        {/* Delete option if custom user post */}
                        {post.id.startsWith('post-') && post.id !== 'post-1' && post.id !== 'post-2' && post.id !== 'post-3' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm('Are you sure you want to remove this story?')) {
                                deletePost(post.id);
                              }
                            }}
                            className="p-1 rounded text-[#3A2A2D]/40 hover:text-red-600 transition-colors"
                            title="Delete this post"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────
          CALL TO ACTION FOR WRITERS & VOLUNTEERS
      ──────────────────────────────────────────────────────── */}
      <section className="py-16 bg-[#FBF1E6] border-t border-[#6B1425]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1425]">
            Have a Testimony or Outreach to Share?
          </h2>
          <p className="text-sm sm:text-base text-[#3A2A2D]/80 max-w-xl mx-auto leading-relaxed">
            Every volunteer, doctor, partner, or community beneficiary has a story that can inspire another soul. Click below to add your reflection and photo to our official archive.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-8 py-3.5 rounded-full bg-[#6B1425] hover:bg-[#4A0E1A] text-[#FFF9F2] text-sm font-semibold shadow-md transition-all active:scale-95 inline-flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4 text-[#E8C9B8]" />
              <span>Share a Story Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onPostCreated={(newPost) => {
          // Open newly created post in reader view so the user can verify it immediately!
          setReadingPost(newPost);
        }}
      />

      {/* Blog Post Reader Modal */}
      <BlogPostReaderModal
        post={readingPost}
        onClose={() => setReadingPost(null)}
      />
    </div>
  );
};

export default BlogPage;
