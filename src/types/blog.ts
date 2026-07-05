export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string;
  coverImage: string;
  category: string;
  createdAt: string;
  author: {
    name: string;
    avatar: string;
  };
}