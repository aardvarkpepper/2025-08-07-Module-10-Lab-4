import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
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

  const [fade, setFade] = useState("");

  const toggleFade = () => {
    setFade(prev => prev === "fade" ? "" : "fade");
  }

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  },[isAuthenticated]);

  useEffect (() => {
    toggleFade();
    return () => {
      toggleFade();
    }
  },[])

  return (
    <div>
      <div className = {`blogpost ${fade}`}>
        Welcome to the Admin Dashboard.
      </div>
    </div>
  )
}