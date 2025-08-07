import { useCallback, useState, useMemo } from 'react';
import { authorizedUsers } from '../lib/authorizedUsers';
import { AuthContext } from '../contexts/contexts';

export const AuthProvider = ({children}: React.PropsWithChildren) => {

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Re-reading assignment, actual authentication not required.
  const login = (input: string = "") => {
    setIsAuthenticated(true); // not toggle; it's just always true.
  }

  const logout = () => {
    setIsAuthenticated(false);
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

/**
 * export const AuthContext = createContext<AuthContextType>({
   isAuthenticated: false,
   login: (text: string) => {},
   logout: () => {}
 });
 
 */