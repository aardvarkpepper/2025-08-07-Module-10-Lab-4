import { useContext } from 'react';
import { AuthContext } from '../../contexts/contexts';

export const ConditionalLogoutButton = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  console.log(`ConditionalLogoutButton with isAuthent ${isAuthenticated}`)

  return (
    <div>
      {isAuthenticated ? <button onClick={logout}>Log Out</button> : null}
    </div>
  )
}