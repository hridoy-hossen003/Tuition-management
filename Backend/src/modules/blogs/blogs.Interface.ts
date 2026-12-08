export interface IBlog {
  id?: number; 
  title: string;
  description: string;
  image?: string; 
  category: string;
  author: string;
  createdAt?: Date; 
}
