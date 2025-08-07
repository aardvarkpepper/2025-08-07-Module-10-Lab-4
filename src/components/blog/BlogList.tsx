import { Link } from 'react-router-dom';
import type { BlogListProps } from '../../types';

// {
//   id: `lkawe09sn`,
//   slug: `/blog/ruminations-on-being-a-cow`,
//   title: 'Ruminations on Being a Cow',
//   content: 'Cows are ruminants, defined as an even-toed ungulate mammal that chews the cud regurgitated from its rumen. (definition from Oxford Languages).  What do you think about that?'
// },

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
            <Link to={`blog/${blogPost.id}`}>{blogPost.title } - Read More!</Link>
          </div>
        );
      })}
    </div>
  )
}