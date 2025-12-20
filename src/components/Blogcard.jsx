import './blogcard.css';
<<<<<<< HEAD
import { Link } from 'react-router-dom';

export default function BlogCard({
  id,
=======

export default function BlogCard({
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b
  image,
  category,
  title,
  author,
  date,
  excerpt,
  revealDelay = 0,
<<<<<<< HEAD
  customLink,
=======
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b
}) {
  return (
    <article
      className="blog-card reveal"
      data-reveal
      style={{ transitionDelay: `${revealDelay}ms` }}
      aria-label={title}
    >
      <div className="blog-image">
        <img src={image} alt={title} loading="lazy" />
        <span className="blog-category">{category}</span>
      </div>

      <div className="blog-content">
        <h3 className="blog-title">{title}</h3>
        <p className="blog-meta">
          By <span>{author}</span> • {date}
        </p>

        <p className="blog-excerpt">{excerpt}</p>

<<<<<<< HEAD
        <Link to={customLink || `/post/${id}`} className="read-more-btn">
          Read More →
        </Link>
=======
        <button className="read-more-btn" type="button">
          Read More →
        </button>
>>>>>>> 084234547440a1f75a96e6d1a50ea9675ea6a10b
      </div>
    </article>
  );
}
