
import { useParams } from "react-router-dom";
import { useEffect, useState } from 'react';
import type { BlogProps } from "../../types";

export const Blog = ({ blogPosts }: BlogProps) => {

  let { id } = useParams();

  if (!blogPosts) {
    return <div>No blog available, as blog post list could not be loaded into Blog.tsx.</div>
  }

  const filteredPosts = blogPosts.filter(blogPost => blogPost.id === id);

  if (filteredPosts.length === 0) {
    return <div>Post Not Found</div>
  }

  const [fade, setFade] = useState("");

  const toggleFade = () => {
    setFade(prev => prev === "fade" ? "" : "fade");
  }

  useEffect (() => {
    toggleFade();
    return () => {
      toggleFade();
    }
  },[])

  return (
    <div className = {`blogpost ${fade}`}>
      {filteredPosts.map( filteredBlogPost => <div key={`blog-${filteredBlogPost.id}`}>
        <h2>{filteredBlogPost.title}</h2>
        <div>{filteredBlogPost.content}</div>
      </div>)}
    </div>
  )
}