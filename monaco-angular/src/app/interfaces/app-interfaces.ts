// src/app/interfaces/app-interfaces.ts
export interface User {
  id: number;
  name: string;
  email?: string;
}

export interface Post {
  id: number;
  title: string;
  author: User;
  tags: string[];
  publishedAt?: string;
}

export interface AppContext {
  currentUser: User;
  recentPosts: Post[];
  featureFlags: { beta: boolean; darkMode?: boolean };
}
