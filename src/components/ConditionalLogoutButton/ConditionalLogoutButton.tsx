import { useContext } from 'react';
import { AuthContext } from '../../contexts/contexts';

export const ConditionalLogoutButton = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  console.log(`ConditionalLogoutButton with isAuthent ${isAuthenticated}`)

  return (
    <div>
      <div>
         Conditional Logout Button
      </div>
      <div>
        Is Authenticated set to: {isAuthenticated ? 'true' : 'false'}
      </div>
      {isAuthenticated ? <button onClick={logout}>Log Out</button> : null}
    </div>
  )
}