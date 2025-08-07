import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

const HomePage = () => <h2>Home Page</h2>;
const AboutPage = () => <h2>About Page</h2>;
const ContactPage = () => <h2>Contact Page</h2>;
const NotFoundPage = () => <h2>404 - Page Not Found</h2>;

import './App.css';

function App() {

  return (
    <div>


      <div>
        <nav></nav>
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App;
