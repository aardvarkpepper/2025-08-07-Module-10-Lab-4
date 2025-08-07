export interface AuthContextType {
  isAuthenticated: boolean;
  login: (text: string) => void;
  logout: () => void;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  content: string;
}

export type BlogList = Blog[] | null;

export interface BlogProps {
  blogPosts: BlogList;
}

export interface BlogListProps {
  blogPosts: BlogList;
}

// export type FilterType = 'all' | 'active' | 'completed';

// export interface FilterContextType {
//   filter: FilterType;
//   setFilter: (filter: FilterType) => void;
// }
