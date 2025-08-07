import React from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import { MyComponent } from './components/MyComponent';
import { BlogList } from './components/blog/BlogList';
import { Blog } from './components/blog/Blog';
import { LogIn } from './components/login/LogIn';

import { blogPosts } from './lib/posts';

const HomePage = () => <h2>Home Page</h2>;
const AboutPage = () => <h2>About Page</h2>;
const ContactPage = () => <h2>Contact Page</h2>;
const NotFoundPage = () => <h2>404 - Page Not Found</h2>;
const TestPage = () => <h2>Test Page</h2>;
const UserProfilePage = () => {
  const { userId } = useParams(); // userId matches :userId in the path
  return <h2>User Profile: {userId}</h2>
}

import './App.css';

function App() {

  return (
    <div>

      <div>
        <nav>
          <div>Note:  Bullets change spacing depending on link; probably related to length of text.</div>
          <div>Note:  Link to 'Test', /profile?sort=name not functional.  Look into it.</div>
          <ul>
            <li><Link to="/" >Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to={{ pathname: '/profile', search: '?sort=name' }}>Test</Link></li>
            <li><Link to="/users/123">User Profile Page</Link></li>
            <li>==============</li>
            <li><Link to="/blog">Blog List</Link></li>
            {/* {blogPosts.map((blogPost) => <li key={blogPost.id}><Link to={`blog/${blogPost.slug}`}>{blogPost.title}</Link></li>)} */}
          </ul>
        </nav>
      </div>

      <NavLink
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
      <div>
        My Component
      </div>
      <MyComponent />

      <div>
        Routes start below.
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/profile?sort=name" element={<TestPage />} />
        <Route path="/users/:userId" element={<UserProfilePage />} />
        <Route path="/blog/*" element={<BlogList blogPosts={blogPosts}/>} />
        <Route path="/blog/:id" element={<Blog blogPosts={blogPosts}/>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

    </div>
  )
}

export default App;
