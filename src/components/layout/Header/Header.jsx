import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaWhatsapp, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaFileAlt } from 'react-icons/fa';
import logoDark from '../../../assets/logo-dark.svg';
import './Header.css';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/turnkey-projects', label: 'Turnkey Projects' },
  { path: '/interior', label: 'Interior Items' },
  { path: '/decorative', label: 'Decorative Items' },
  { path: '/contact', label: 'Contact' },
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determine if we're on the home page (where hero image exists)
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check initial state (e.g. navigating to /about which has no hero)
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    // Re-check scroll position when route changes
    setIsScrolled(window.scrollY > 60);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const update = () => {
      if (headerRef.current) {
        document.documentElement.style.setProperty(
          '--header-total-height',
          `${headerRef.current.offsetHeight}px`
        );
      }
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, [isScrolled]);

  // Transparent on home page when at top, solid glass otherwise
  const isTransparent = isHomePage && !isScrolled;

  return (
    <>
      <motion.header
        ref={headerRef}
        className={`header ${isScrolled ? 'header-scrolled' : ''} ${isTransparent ? 'header-transparent' : ''}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Top Bar — hidden when transparent */}
        {!isTransparent && (
          <div className="header-top-bar">
            <div className="container-wide top-bar-content">
              <div className="top-bar-left">
                <span className="top-bar-location">
                  <FaMapMarkerAlt /> <span>Morbi, Gujarat</span>
                </span>
                <span className="top-bar-divider" aria-hidden="true" />
                <span className="top-bar-tagline">✨ India's Premium Decor Solutions</span>
              </div>
              <div className="top-bar-right">
                <a href="mailto:aangandecor7@gmail.com" className="top-bar-link">
                  <FaEnvelope /> <span>aangandecor7@gmail.com</span>
                </a>
                <span className="top-bar-divider" aria-hidden="true" />
                <a href="tel:+917069621777" className="top-bar-link">
                  <FaPhoneAlt /> <span>+91 70696 21777</span>
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="container-wide header-content">
          {/* Logo */}
          <Link to="/" className="logo" aria-label="Aangan Decor — Home">
            <img src={logoDark} alt="Aangan Decor" className="logo-image" width="76" height="47" />
          </Link>

          {/* Desktop Nav */}
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`desktop-nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <a
              href="https://wa.me/917069621777?text=Hi!%20I%27m%20interested%20in%20Aangan%20Decor%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="header-whatsapp"
              aria-label="WhatsApp us"
              title="Chat on WhatsApp"
            >
              <span className="whatsapp-status-dot" aria-hidden="true" />
              <FaWhatsapp className="header-icon" />
              <span className="header-btn-text">WhatsApp</span>
            </a>

            <Link 
              to="/contact" 
              className="btn btn-gold header-cta" 
              aria-label="Get Quote" 
              title="Get Quote"
            >
              <FaFileAlt className="header-icon header-cta-icon" />
              <span className="header-btn-text">Get Quote</span>
            </Link>

            <motion.button
              className={`menu-button ${isTransparent ? 'menu-button-light' : ''}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              title={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="menu-icon-inner"
                >
                  {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Overlay Menu Portal */}
      {mounted && createPortal(
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="fullscreen-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {/* Dedicated Top Bar inside Mobile Overlay */}
              <div className="mobile-overlay-header">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} aria-label="Aangan Decor — Home">
                  <img src={logoDark} alt="Aangan Decor" className="logo-image overlay-logo" width="76" height="47" />
                </Link>
                <button
                  className="overlay-close-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="fullscreen-menu-wrapper">
                {/* Left brand panel (Desktop/Tablet wide) */}
                <div className="menu-left">
                  <div className="menu-brand-content">
                    <span className="menu-brand-eyebrow">Premium Decor Solutions</span>
                    <h2 className="menu-brand-title">Aangan<br />Group</h2>
                    <div className="menu-contact-info">
                      <p>Morbi, Gujarat — India</p>
                      <a href="mailto:aangandecor7@gmail.com">aangandecor7@gmail.com</a>
                      <a href="tel:+917069621777">+91 70696 21777</a>
                    </div>
                  </div>
                  <div className="menu-blob" aria-hidden="true" />
                </div>

                {/* Navigation Panel */}
                <div className="menu-right">
                  <span className="mobile-menu-eyebrow">✨ Aangan Decor • Luxury Interiors</span>

                  <nav className="fullscreen-nav" aria-label="Full screen navigation">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.path}
                        initial={{ x: 30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.05 + index * 0.05, duration: 0.35, ease: 'easeOut' }}
                      >
                        <Link
                          to={link.path}
                          className={`fullscreen-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span className="nav-number">0{index + 1}</span>
                          <span className="nav-text">{link.label}</span>
                        </Link>
                      </motion.div>
                    ))}
                  </nav>

                  <motion.div
                    className="menu-footer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    <div className="mobile-menu-actions">
                      <Link
                        to="/contact"
                        className="btn btn-gold mobile-action-btn"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Get Free Quote
                      </Link>
                      <a
                        href="https://wa.me/917069621777?text=Hi!%20I%27m%20interested%20in%20Aangan%20Decor%20products."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mobile-wa-pill"
                      >
                        <FaWhatsapp /> <span>WhatsApp Us</span>
                      </a>
                    </div>

                    <div className="menu-socials">
                      <a href="https://www.instagram.com/aangan__decor" target="_blank" rel="noopener noreferrer" className="social-link">Instagram</a>
                      <a href="https://www.facebook.com/AanganDecor" target="_blank" rel="noopener noreferrer" className="social-link">Facebook</a>
                      <a href="https://wa.me/917069621777?text=Hi!%20I%27m%20interested%20in%20Aangan%20Decor%20products." target="_blank" rel="noopener noreferrer" className="social-link">WhatsApp</a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

export default Header;
