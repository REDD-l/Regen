import React from 'react';
import { useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo-new.png';

const Footer = () => {
  const navigate = useNavigate();

  const handleReturnToTop = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div 
        className="logo-container" 
        onClick={handleReturnToTop}
        style={{ justifyContent: 'center', marginBottom: '1rem', cursor: 'pointer' }}
      >
        <img src={logoImg} alt="Regen Metals Icon" style={{ width: '40px', height: '40px', clipPath: 'circle(46%)', mixBlendMode: 'multiply' }} />
        <span><span className="text-gradient">Re</span>gen Metals</span>
      </div>
      <p className="footer-text">© {new Date().getFullYear()} Regen Metals Inc. Sustainable Battery Recycling.</p>
    </footer>
  );
};

export default Footer;
