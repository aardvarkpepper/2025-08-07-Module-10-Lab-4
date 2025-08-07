import { useContext } from "react";
import { AuthContext } from "../../contexts/contexts";

const { logout } = useContext(AuthContext);

export const LogOutButton = () => {

  return (
    <button onClick={logout}>Log Out</button>
  )
}