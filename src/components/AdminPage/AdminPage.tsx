import { useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../contexts/contexts";

/**
 * 
 * @returns Admin Page (/admin):
This page should be protected. It should only be accessible to authenticated users.
If an unauthenticated user tries to access /admin directly, they should be redirected to the /login page.
The content can be simple, for example: “Welcome to the Admin Dashboard.”
 */

export const AdminPage = () => {

  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  },[isAuthenticated]);

  return (
    <div>
      <div>
        Welcome to the Admin Dashboard.
      </div>
    </div>
  )
}