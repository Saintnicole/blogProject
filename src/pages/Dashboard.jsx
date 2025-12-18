import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import BlogCard from '../components/Blogcard.jsx';
import Button from '../components/Button.jsx';
import Footer from '../components/Footer.jsx';
import './Dashboard.css';
// a dedicated Dashboard stylesheet (replaces Landing.css for this page)

const SAMPLE_POSTS = [
  {
    id: 1,
    image: '/public/sample-1.jpg',
    category: 'Tech',
    title: 'Getting started with Vite',
    author: 'Jane Doe',
    date: 'Dec 10, 2025',
    excerpt: 'A short introduction to building fast web apps with Vite.',
  },
  {
    id: 2,
    image: '/public/sample-2.jpg',
    category: 'Design',
    title: 'Design tips for accessible UIs',
    author: 'John Smith',
    date: 'Dec 12, 2025',
    excerpt: 'Practical advice for making interfaces accessible to everyone.',
  },
];

export default function Dashboard() {
  const [posts, setPosts] = useState(() => {
    try {
      const raw = localStorage.getItem('posts');
      return raw ? JSON.parse(raw) : SAMPLE_POSTS;
    } catch (e) {
      return SAMPLE_POSTS;
    }
  });

  const [form, setForm] = useState({
    title: '',
    author: '',
    category: '',
    image: '',
    excerpt: '',
  });

  useEffect(() => {
    localStorage.setItem('posts', JSON.stringify(posts));
  }, [posts]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) return;

    const newPost = {
      id: Date.now(),
      image: form.image || 'https://hds.hel.fi/images/foundation/visual-assets/placeholders/image-m@2x.png',
      category: form.category || 'General',
      title: form.title.trim(),
      author: form.author.trim(),
      date: new Date().toLocaleDateString(),
      excerpt: form.excerpt || '',
    };

    setPosts((p) => [newPost, ...p]);
    setForm({ title: '', author: '', category: '', image: '', excerpt: '' });
  }

  return (
    <>

      <Navbar />

      <main className="dashboard container fullwidth">
        

        <div className="dashboard-grid">
            
          <section className="blog-section">
            <h2 className="section-title">All posts </h2>
            <p className="section-subtitle">Manage your blog posts below.</p>
            <div className="blog-cards">
              {posts.length === 0 ? (
                <p>No posts yet.</p>
              ) : (
                posts.map((p, i) => (
                  <BlogCard
                    key={p.id}
                    image={p.image}
                    category={p.category}
                    title={p.title}
                    author={p.author}
                    date={p.date}
                    excerpt={p.excerpt}
                    revealDelay={i * 50}
                  />
                ))
              )}
            </div>
          </section>

          <aside className="sidebar">
            <div className="post-form sticky">
              <h2>Add new post</h2>
              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-row">
                  <label>Title</label>
                  <input name="title" value={form.title} onChange={handleChange} required />
                </div>

                <div className="form-row">
                  <label>Author</label>
                  <input name="author" value={form.author} onChange={handleChange} required />
                </div>

                <div className="form-row">
                  <label>Category</label>
                  <input name="category" value={form.category} onChange={handleChange} />
                </div>

                <div className="form-row">
                  <label>Image URL</label>
                  <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
                </div>

                <div className="form-row form-full">
                  <label>Excerpt</label>
                  <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={4} />
                </div>

                <div className="form-actions form-full">
                  <Button text="Add Post" />
                </div>
              </form>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}