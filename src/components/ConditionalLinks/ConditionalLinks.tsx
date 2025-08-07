import { useContext } from "react";
import { AuthContext } from "../../contexts/contexts";
import { Link } from 'react-router-dom';

export const ConditionalLinks = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <>
      {isAuthenticated ? <li><Link to="/admin">Admin Page</Link></li> : null}
    </>
  )
}