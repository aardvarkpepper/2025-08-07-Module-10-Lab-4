import { useContext } from "react";
import { AuthContext } from "../../contexts/contexts";

export const LogInButton = () => {

  const { login } = useContext(AuthContext);
  return (
    <div>
      <button onClick={() => login("")}>Log In</button>
    </div>
  )
}