import { createContext } from 'react';
import type { AuthContextType } from '../types';

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  login: (text: string) => {},
  logout: () => {}
});

/**
 * 3. Authentication System (AuthContext)
Auth Context:
Create a context (AuthContext) to manage the authentication state.
The context should provide:
isAuthenticated: A boolean indicating the user’s login status.
login(): A function to simulate logging in (sets isAuthenticated to true).
logout(): A function to simulate logging out (sets isAuthenticated to false).
Login Page (/login):
A simple page with a “Log In” button that calls the login() function from the context.
Navbar/Header:
The application’s main navigation should display a “Log In” link if the user is logged out, and a “Log Out” button and a link to the “Admin” page if the user is logged in.
Actual authentication is not required, but you should use the AuthContext to manage the authentication state and switch between the login and logout states when the buttons are clicked.
4. Protected Admin Route
Admin Page (/admin):
This page should be protected. It should only be accessible to authenticated users.
If an unauthenticated user tries to access /admin directly, they should be redirected to the /login page.
The content can be simple, for example: “Welcome to the Admin Dashboard.”
5. (Bonus) Page Transitions
As a bonus, add simple fade-in/fade-out transitions when navigating between pages. Libraries like framer-motion (specifically its AnimatePresence component) are excellent for this.
 */