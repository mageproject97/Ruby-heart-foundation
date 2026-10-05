import React, { createContext, useContext, useState, useEffect } from 'react';
import { BlogPost, BlogCategory } from '../types/blog';
import { INITIAL_BLOG_POSTS } from '../data/initialBlogPosts';

const STORAGE_KEY = 'rhf_blog_posts_v1';

interface BlogContextType {
  posts: BlogPost[];
  addPost: (post: Omit<BlogPost, 'id' | 'publishedAt' | 'likesCount'>) => BlogPost;
  deletePost: (id: string) => void;
  likePost: (id: string) => void;
  getPostById: (id: string) => BlogPost | undefined;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const BlogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to load blog posts from localStorage', e);
    }
    return INITIAL_BLOG_POSTS;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch (e) {
      console.warn('Failed to save blog posts to localStorage', e);
    }
  }, [posts]);

  const addPost = (postData: Omit<BlogPost, 'id' | 'publishedAt' | 'likesCount'>): BlogPost => {
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const newPost: BlogPost = {
      ...postData,
      id: `post-${Date.now()}`,
      publishedAt: formattedDate,
      likesCount: 0,
    };

    setPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const likePost = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likesCount: p.likesCount + 1 } : p))
    );
  };

  const getPostById = (id: string) => {
    return posts.find((p) => p.id === id);
  };

  return (
    <BlogContext.Provider value={{ posts, addPost, deletePost, likePost, getPostById }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};
