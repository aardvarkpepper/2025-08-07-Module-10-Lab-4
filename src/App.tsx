import { useState } from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import { BlogList } from './components/Blog_Components/BlogList';
import { Blog } from './components/Blog_Components/Blog';
import { AuthProvider } from './components/providers/AuthProvider';
import { AdminPage } from './components/AdminPage/AdminPage';
import { ConditionalLinks } from './components/ConditionalLinks/ConditionalLinks';
import { ConditionalLogoutButton } from './components/ConditionalLogoutButton/ConditionalLogoutButton';
import { LogInButton } from './components/LogIn_Components/LogInButton';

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
      <div className={`${theme} outercontainer`}>

        {/* <div> */}
        <div className='flexh ai-center jc-spacebetween'>
          <button onClick={toggleTheme}>Toggle {theme === 'dark' ? 'light' : 'dark'} mode</button>
          <nav className='flexh ai-center'>
            <ul className='flexh'>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/login">Log In</Link></li>
              <li><Link to="/blog">Blog List</Link></li>
              <ConditionalLinks />
            </ul>
            <ConditionalLogoutButton />
          </nav>
        </div>
        <div>
          Note:  Fade in/out transition most visible when moving from blog post (not list, but individual post) to Admin Page.
        </div>
        <h2>
          ROUTES:
        </h2>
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