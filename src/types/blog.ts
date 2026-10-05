export type BlogCategory =
  | 'Healthcare'
  | 'Education'
  | 'Community Relief'
  | 'Women & Youth'
  | 'Stories of Hope';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageCaption?: string;
  authorName: string;
  authorRole: string;
  category: BlogCategory;
  publishedAt: string;
  readTimeMinutes: number;
  likesCount: number;
}
