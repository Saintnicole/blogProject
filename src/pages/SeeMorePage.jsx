/*
import { Link, useParams, useNavigate } from 'react-router-dom';
import { news } from '../components/data';

const SeeMorePage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    news;
    const newsItem = news.find((news) => news.id === id);
    const handleBack = () => {
        navigate('/news-page');
    }
    return(
        <div>
            <button onClick={handleBack}>Back to News Page</button>
            <img src={newsItem.posterUrl} alt={newsItem.title}
            style={{ width: '250px', height: '225px', objectFit: 'cover' }}
            />
            <h1>{newsItem.title}</h1>
            <p>{newsItem.details}</p>
        </div>
    )
}
export default SeeMorePage;

import "./SeeMorePage.css";
import { useParams, useNavigate } from 'react-router-dom';
import { news } from '../components/data';
import './SeeMorePage.css'; // We will create this SCSS/CSS file

const SeeMorePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Fix: Convert the URL string ID back to a Number to match Date.now()
    const newsItem = news.find((item) => item.id === Number(id));

    const handleBack = () => {
        navigate('/news-page');
    };

    // Safety: Handle cases where the news item isn't found
    if (!newsItem) {
        return (
            <div className="error-container">
                <h2>News item not found!</h2>
                <button onClick={handleBack}>Go Back</button>
            </div>
        );
    }

    return (
        <div className="article-container">
            <nav className="article-nav">
                <button className="back-btn" onClick={handleBack}>
                    ← Back to News
                </button>
                <span className="category-tag">{newsItem.category}</span>
            </nav>

            <header className="article-header">
                <h1>{newsItem.title}</h1>
                <div className="article-meta">
                    <p>By <strong>{newsItem.author}</strong> • {newsItem.date}</p>
                </div>
            </header>

            <div className="image-wrapper">
                {/* Full picture display }
                <img 
                    src={newsItem.posterUrl} 
                    alt={newsItem.title} 
                    className="full-poster" 
                />
            </div>

            <article className="article-body">
                <p className="excerpt">{newsItem.excerpt}</p>
                <hr />
                {/* Full details display *}
                <div className="full-content">
                    {newsItem.details}
                </div>
            </article>
        </div>
    );
};

export default SeeMorePage;


import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './SeeMorePage.css';

export default function SeeMorePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    // Retrieve posts from localStorage to ensure dynamic data is found
    const savedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    const foundPost = savedPosts.find((p) => p.id === Number(id));
    setPost(foundPost);
  }, [id]);

  if (!post) {
    return (
      <div className="error-state">
        <h2>Post not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="seemore-layout">
      <Navbar />
      <main className="article-container">
        {/* Navigation Section }
        <header className="article-nav">
          <button className="back-button" onClick={() => navigate(-1)}>
            <span className="icon">←</span> Go Back
          </button>
          <span className="category-badge">{post.category}</span>
        </header>

        {/* Hero Image Section - Made Bigger }
        <div className="article-hero">
          <img src={post.image} alt={post.title} className="hero-image" />
        </div>

        {/* Content Section }
        <article className="article-content">
          <h1 className="article-title">{post.title}</h1>
          <div className="article-meta">
            <span className="author">By <strong>{post.author}</strong></span>
            <span className="divider">|</span>
            <span className="date">{post.date}</span>
          </div>
          
          <div className="article-body">
            <p className="lead-text">{post.excerpt}</p>
            {/* Added extra details to simulate a full article }
            <div className="full-text">
              <p>
                This detailed view provides comprehensive information about <strong>{post.title}</strong>. 
                In a real-world application, this content would be fetched from a database or CMS.
              </p>
              <p>
                The Requirements Analysis phase ensures that stakeholders have a clear understanding 
                of this information domain before construction begins.
              </p>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
  
 
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
// Import your hardcoded data as a fallback
import { news } from '../components/data'; 
import './seeMorePage.css'

export default function SeeMorePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    // 1. Fetch the dynamic posts from localStorage
    const savedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    
    // 2. Combine them with your hardcoded data so both types work
    const allAvailableData = [...savedPosts, ...news];

    // 3. Find the post using Number() to fix the string/number mismatch
    const foundPost = allAvailableData.find((p) => p.id === Number(id));
    
    setPost(foundPost);
  }, [id]);

  if (!post) {
    return (
      <div className="error-state">
        <h2>Post not found</h2>
        <p>The ID {id} does not exist in your current data set.</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <main className="article-container">
       {/* ... rest of your styled JSX ... }
       <h1>{post.title}</h1>
       <img src={post.image} alt={post.title} />
       <p>{post.details || post.excerpt}</p>
    </main>
  );
}
  */
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import './SeeMorePage.scss'; // Import the new styles
import Button from '../components/Button.jsx';


export default function SeeMorePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  // Default image to use if the post image is missing or broken
  const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop";

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
    const foundPost = savedPosts.find((p) => p.id === Number(id));
    setPost(foundPost);
  }, [id]);

  if (!post) {
    return (
      <div className="not-found-container">
        <h2>Article Not Found</h2>
        <Button onClick={() => navigate('/dashboard')}>BACK</Button>
      </div>
    );
  }

  return (
    <div className="article-page">
      <Navbar />
      
      <main className="article-layout">
        {/* Navigation / Go Back Button */}
        <div className="top-nav">
          <button className="btn-back" onClick={() => navigate('/dashboard')}>
            ← Back to Home
          </button>
          <span className="badge">{post.category || 'News'}</span>
        </div>

        {/* Hero Section */}
        <header className="article-header">
          <h1 className="main-title">{post.title}</h1>
          <div className="meta-info">
            <span>By <strong>{post.author}</strong></span>
            <span className="dot">•</span>
            <span>{post.date}</span>
          </div>
        </header>

        {/* Big Image Section */}
        <figure className="article-figure">
          <img 
            src={post.image && post.image !== "" ? post.image : DEFAULT_IMAGE} 
            alt={post.title} 
            className="big-image" 
          />
        </figure>

        {/* Full Details Section */}
        <section className="article-body">
          <p className="excerpt-text">{post.excerpt}</p>
          <hr className="divider" />
          <div className="details-content">
            {/* Displaying full details if available, otherwise excerpt */}
            {post.details || post.excerpt}
          </div>
        </section>
      </main>

      
    </div>
  );
}