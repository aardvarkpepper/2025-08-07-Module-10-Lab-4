import { useCallback, useState, useMemo } from 'react';
import { AuthContext } from '../../contexts/contexts';

export const AuthProvider = ({children}: React.PropsWithChildren) => {

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Re-reading assignment, actual authentication not required.
  const login = (input: string = "") => {
    setIsAuthenticated(true); // not toggle; it's just always true.
    console.log(`isAuthent was set to ${isAuthenticated}`); // this won't reflect current state ofc.
  }

  const logout = () => {
    setIsAuthenticated(false);
    console.log(`isAuthent was set to ${isAuthenticated}`); // this won't reflect current state ofc.
  }

  const AuthContextValue = {
    isAuthenticated,
    login,
    logout
  }

  return (
    <AuthContext value={AuthContextValue}>
      {children}
    </AuthContext>
  )
}