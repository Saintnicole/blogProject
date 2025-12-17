import './navbar.css'
export default function Navbar() {
  
    return (
    <nav className="nav">
        <div className="container">
            <h1 className="logo">Sunrise Blog</h1>

            <div className="nav-links">
              <a className="nav-item" href="#">
                <span className="nav-item-label">Login</span>
                <svg className="outline" viewBox="0 0 220 50" aria-hidden="true">
                  <rect className="rect" x="2" y="2" width="216" height="46" rx="23" />
                </svg>
              </a>

              <a className="nav-item" href="#">
                <span className="nav-item-label">Sign Up</span>
                <svg className="outline" viewBox="0 0 220 50" aria-hidden="true">
                  <rect className="rect" x="2" y="2" width="216" height="46" rx="23" />
                </svg>
              </a>
            </div>
        </div>
    </nav>
        
    )
  }