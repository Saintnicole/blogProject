import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './navbar.css'
export default function Navbar() {
    const linksRef = useRef(null);
    const activeElRef = useRef(null);

    const moveOutlineTo = (el) => {
      const links = linksRef.current;
      if (!links || !el) return;

      activeElRef.current = el;

      // Place the animation tightly around the hovered item.
      const padX = 22;
      const padY = 14;
      const x = el.offsetLeft - padX;
      const y = el.offsetTop - padY;
      const w = el.offsetWidth + padX * 2;
      const h = el.offsetHeight + padY * 2;

      links.style.setProperty('--outline-x', `${x}px`);
      links.style.setProperty('--outline-y', `${y}px`);
      links.style.setProperty('--outline-w', `${w}px`);
      links.style.setProperty('--outline-h', `${h}px`);
    };

    useEffect(() => {
      const links = linksRef.current;
      if (!links) return;

      const first = links.querySelector('.btn');
      if (first) moveOutlineTo(first);

      const onResize = () => {
        if (activeElRef.current) moveOutlineTo(activeElRef.current);
      };

      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }, []);

    return (
    <nav className="nav">
        <div className="container">
            <h1 className="logo">Sunrise Blog</h1>

            <div className="nav-links" ref={linksRef}>
              <div className="btn" onMouseEnter={(e) => moveOutlineTo(e.currentTarget)}>
                Login
              </div>
              <div className="btn" onMouseEnter={(e) => moveOutlineTo(e.currentTarget)}>
                Sign Up
              </div>
                            <Link to="/dashboard" className="btn" onMouseEnter={(e) => moveOutlineTo(e.currentTarget)}>
                Dashboard
              </Link>

              <svg
                className="outline"
                viewBox="0 0 100 50"
                aria-hidden="true"
              >
                <path className="corner corner-tl" d="M10 30 V10 H30" />
                <path className="corner corner-br" d="M70 40 H90 V20" />
              </svg>
            </div>
        </div>
    </nav>
        
    )
  }