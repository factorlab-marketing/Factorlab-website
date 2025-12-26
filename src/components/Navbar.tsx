import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <img src="/images/logo.png" alt="FactorLab" className="navbar-logo-img" style={{ height: '40px' }} />
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links desktop-only">
          <Link to="/offerings">Offerings</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="navbar-actions desktop-only">
          <button
            className="btn btn-icon theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ textDecoration: 'none' }}>Book Call</a>
          <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            Invest Now <ArrowRight size={18} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mobile-menu">
            <Link to="/offerings" onClick={() => setIsOpen(false)}>Offerings</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/blog" onClick={() => setIsOpen(false)}>Blog</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>

            <div className="mobile-actions">
              <button
                className="btn btn-outline theme-toggle-mobile"
                onClick={() => { toggleTheme(); setIsOpen(false); }}
              >
                {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              </button>
              <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ justifyContent: 'center', textDecoration: 'none' }}>Book Call</a>
              <a href="https://calendly.com/manideepak-factorlab/20min" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ justifyContent: 'center', textDecoration: 'none' }}>Invest Now</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
