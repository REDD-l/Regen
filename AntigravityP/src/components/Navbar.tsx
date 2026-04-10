import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo-new.png';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('enter-site', { detail: id }));
      }, 100);
    } else {
      window.dispatchEvent(new CustomEvent('enter-site', { detail: id }));
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('enter-site', { detail: 'home' }));
      }, 100);
    } else {
      window.dispatchEvent(new CustomEvent('enter-site', { detail: 'home' }));
    }
  };

  return (
    <nav className="navbar">
      <a href="/" onClick={handleHomeClick} className="logo-container" style={{ textDecoration: 'none', cursor: 'pointer' }}>
        <img src={logoImg} alt="Regen Metals Icon" style={{ width: '44px', height: '44px', clipPath: 'circle(46%)', mixBlendMode: 'multiply' }} />
        <span style={{ marginLeft: '4px' }}><span className="text-gradient">Re</span>gen Metals</span>
      </a>
      <div className="nav-links">
        <button 
          className="nav-link" 
          onClick={() => handleScrollTo('process')}
          style={{ 
            color: '#10b981', 
            fontWeight: '600', 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer',
            padding: '0'
          }}
        >
          Home
        </button>
        <Link to="/calculator" className="nav-link">Calculator</Link>
        <Link to="/blog" className="nav-link">Blog</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/partner" style={{textDecoration: 'none'}}>
          <button className="btn-primary" style={{ padding: '0.4rem 1.2rem', fontSize: '0.875rem' }}>
            Start a Recycling Partnership
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
