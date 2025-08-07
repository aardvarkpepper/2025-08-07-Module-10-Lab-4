
import { useParams, Link } from "react-router-dom";
import type { BlogProps } from "../../types";

export const Blog = ({ blogPosts }: BlogProps) => {

  /**
   * Blog.tsx:22 Uncaught ReferenceError: id is not defined
    at Blog.tsx:22:46
   */
  let { id } = useParams();

  // note:  localhost 5173 is not guaranteed.  Handle?  also purpose is unclear for this implementation.  Original example used useFetch, I think.
  // const url = `http://localhost:5173/recipes/${id}`;


  return (
    <div></div>
  )
}