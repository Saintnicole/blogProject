import './blogcard.css';

export default function BlogCard({
  image,
  category,
  title,
  author,
  date,
  excerpt,
  revealDelay = 0,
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

        <button className="read-more-btn" type="button">
          Read More →
        </button>
      </div>
    </article>
  );
}
