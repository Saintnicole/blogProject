
<<<<<<< HEAD
import React, { useState } from 'react';
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx'
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import PostDetails from './pages/PostDetails';
import { initialPosts } from './data/posts';

function App() {
  const [posts, setPosts] = useState(initialPosts);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };
=======
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx'


function App() {
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
<<<<<<< HEAD
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home posts={posts} />} />
          <Route path="/create-post" element={<CreatePost addPost={addPost} />} />
          <Route path="/post/:id" element={<PostDetails posts={posts} />} />
=======
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b
        </Routes>
      </Router>
    </>

  )
}

export default App

