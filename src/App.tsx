import { useState } from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import { MyComponent } from './components/MyComponent';
import { BlogList } from './components/Blog_Components/BlogList';
import { Blog } from './components/Blog_Components/Blog';
import { LogIn } from './components/LogIn_Components/LogIn';
import { AuthProvider } from './components/providers/AuthProvider';
import { AdminPage } from './components/AdminPage/AdminPage';
import { ConditionalLinks } from './components/ConditionalLinks/ConditionalLinks';
import { ConditionalLogoutButton } from './components/ConditionalLogoutButton/ConditionalLogoutButton';
import { LogInButton } from './components/LogIn_Components/LogInButton';

/**
 * 
 * What is<Link to={{ pathname: '/profile', search: '?sort=name' }}
 * 
 * What is this NavLink thing?
 * <NavLink
        to="/messages"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'black',
        })}
      >
        Messages
      </NavLink>

      <NavLink
        to="/tasks"
        className={({ isActive }) => isActive ? 'active-link' : 'inactive-link'}
      >
        Tasks
      </NavLink>

      this thing navigates back to dashboard via MyComponent?
      <div>
        My Component
      </div>
      <MyComponent />


        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/profile?sort=name" element={<TestPage />} />
        <Route path="/users/:userId" element={<UserProfilePage />} />
 * 

        A single AuthProvider must wrap to provide a single context to all wrapped components?  Can't use separate instantiations of AuthProvider to provide a single context, I think. 
 * 
 */

import { blogPosts } from './lib/posts';

import './App.css';

function App() {

  const HomePage = () => <div>Home Page</div>
  const NotFoundPage = () => <div>404 Page Not Found</div>

  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }

  return (
    <AuthProvider>
      <div className={`${theme}`}>
        <button onClick={toggleTheme}>Toggle {theme === 'dark' ? 'light' : 'dark'} mode</button>

        <div>
          <nav>
            <ul>
              {/* <li><Link to={{ pathname: '/profile', search: '?sort=name' }}>Test</Link></li> */}
              <li><Link to="/">Home</Link></li>
              <li><Link to="/login">Log In</Link></li>
              <li><Link to="/blog">Blog List</Link></li>
              <ConditionalLinks />

            </ul>
          </nav>
          <ConditionalLogoutButton />

        </div>

        <div>
          ROUTES:
        </div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/login" element={<LogInButton />} />
          <Route path="/blog/*" element={<BlogList blogPosts={blogPosts} />} />
          <Route path="/blog/:id" element={<Blog blogPosts={blogPosts} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

      </div>
    </AuthProvider>
  )
}

export default App;

/**
 * notes:  login, logout contain the button
 */
