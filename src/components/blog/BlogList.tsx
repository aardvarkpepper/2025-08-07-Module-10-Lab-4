import { Link, Routes, Route } from 'react-router-dom';
import type { BlogListProps } from '../../types';
import { Blog } from './Blog';

export const BlogList = ({ blogPosts }: BlogListProps) => {

  if (!blogPosts) {
    return <div>No blog list available.</div>
  }

  return (
    <div>
      <h2>Blog List</h2>
      {blogPosts.map(blogPost => {
        return (
          <div key={blogPost.id}>
            <Link to={`/blog/${blogPost.id}`}>{blogPost.title} - Read More!</Link>
          </div>
        );
      })}
    </div>
  )
}