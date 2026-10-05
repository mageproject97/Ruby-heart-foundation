import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Heart,
  Share2,
  Calendar,
  Clock,
  User,
  Check,
  ArrowLeft,
  Quote,
} from 'lucide-react';
import { BlogPost } from '../types/blog';
import { useBlog } from '../context/BlogContext';

interface BlogPostReaderModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogPostReaderModal: React.FC<BlogPostReaderModalProps> = ({
  post,
  onClose,
}) => {
  const { likePost } = useBlog();
  const [hasLiked, setHasLiked] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  if (!post) return null;

  const handleLike = () => {
    if (!hasLiked) {
      likePost(post.id);
      setHasLiked(true);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  // Split paragraphs
  const paragraphs = post.content.split('\n\n').filter((p) => p.trim().length > 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        />

        {/* Reader Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', duration: 0.45, bounce: 0.1 }}
          className="relative w-full max-w-3xl bg-[#FFF9F2] rounded-3xl shadow-2xl border border-[#6B1425]/15 overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col"
        >
          {/* Top Sticky Bar */}
          <div className="bg-[#FFF9F2]/95 backdrop-blur-md px-6 py-4 border-b border-[#6B1425]/10 flex items-center justify-between shrink-0">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1425] hover:text-[#4A0E1A] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Stories</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBF1E6] hover:bg-[#6B1425]/10 text-xs font-semibold text-[#6B1425] transition-colors"
                title="Share this story"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </>
                )}
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-[#3A2A2D]/60 hover:text-[#6B1425] hover:bg-[#6B1425]/10 transition-colors"
                aria-label="Close reader"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Reader Body */}
          <div className="p-6 sm:p-10 md:p-12 overflow-y-auto space-y-8">
            {/* Header metadata (Clean unboxed text per Zero-Pill discipline) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B5485D] uppercase tracking-wider">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTimeMinutes} min read</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#6B1425] leading-[1.15] text-balance">
                {post.title}
              </h1>

              {/* Author byline */}
              <div className="flex items-center gap-3 pt-2 pb-4 border-b border-[#6B1425]/10 text-xs sm:text-sm text-[#3A2A2D]">
                <div className="w-10 h-10 rounded-full bg-[#6B1425]/10 text-[#6B1425] flex items-center justify-center font-serif font-bold text-base">
                  {post.authorName.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-[#6B1425]">{post.authorName}</div>
                  <div className="text-[#3A2A2D]/70 text-xs">{post.authorRole}</div>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-2xl overflow-hidden border border-[#6B1425]/15 bg-stone-100">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-64 sm:h-80 md:h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              {post.imageCaption && (
                <div className="p-3 bg-[#FBF1E6] text-xs font-serif italic text-[#3A2A2D]/70 text-center">
                  {post.imageCaption}
                </div>
              )}
            </div>

            {/* Editorial Prose with Drop Cap */}
            <div className="prose prose-stone max-w-none text-[#3A2A2D] text-base sm:text-lg leading-relaxed space-y-6">
              {paragraphs.map((p, idx) => {
                if (idx === 0) {
                  return (
                    <p
                      key={idx}
                      className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#6B1425] leading-relaxed"
                    >
                      {p}
                    </p>
                  );
                }
                return (
                  <p key={idx} className="leading-relaxed">
                    {p}
                  </p>
                );
              })}
            </div>

            {/* Like & Support Footer */}
            <div className="pt-8 border-t border-[#6B1425]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleLike}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-all ${
                    hasLiked
                      ? 'bg-[#6B1425] text-white border-[#6B1425]'
                      : 'bg-white text-[#6B1425] border-[#6B1425]/20 hover:bg-[#6B1425]/10'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      hasLiked ? 'fill-current text-white' : 'text-[#6B1425]'
                    }`}
                  />
                  <span>
                    {hasLiked ? 'Appreciated' : 'Appreciate Story'} ({post.likesCount})
                  </span>
                </button>
              </div>

              <div className="text-xs text-[#3A2A2D]/70 tracking-wider uppercase font-semibold">
                Ruby&apos;s Heart Foundation · Field Notes
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BlogPostReaderModal;
