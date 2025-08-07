
import { useParams } from "react-router-dom";
import type { BlogProps } from "../../types";

export const Blog = ({ blogPosts }: BlogProps) => {

  /**
   * Blog.tsx:22 Uncaught ReferenceError: id is not defined
    at Blog.tsx:22:46
   */
  let { id } = useParams();

  // note:  localhost 5173 is not guaranteed.  Handle?  also purpose is unclear for this implementation.  Original example used useFetch, I think.
  // const url = `http://localhost:5173/recipes/${id}`

  //   {
  //   id: `lkawe09sn`,
  //   slug: `/blog/ruminations-on-being-a-cow`,
  //   title: 'Ruminations on Being a Cow',
  //   content: 'Cows are ruminants, defined as an even-toed ungulate mammal that chews the cud regurgitated from its rumen. (definition from Oxford Languages).  What do you think about that?'
  // },

  // note:  the .filter.map is excessive.
  if (!blogPosts) {
    return <div>No blog available, as blog post list could not be loaded into Blog.tsx.</div>
  }

  const filteredPosts = blogPosts.filter(blogPost => blogPost.id === id);

  if (filteredPosts.length === 0) {
    return <div>Post Not Found</div>
  }

  return (
    <div>
      {filteredPosts.map( filteredBlogPost => <div key={`blog-${filteredBlogPost.id}`}>
        <h2>{filteredBlogPost.title}</h2>
        <div>{filteredBlogPost.content}</div>
      </div>)}
    </div>
  )
}