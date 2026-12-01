import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileCertOpen, setMobileCertOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const handleGetQuote = () => {
    navigate('/contact');
    closeMenu();
    setTimeout(() => {
      const form = document.getElementById('contact-form');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <NavLink to="/" className="nav-logo" onClick={closeMenu}>
            <div className="nav-logo-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path d="M12 2L2 19h20L12 2z" />
                <circle cx="12" cy="16" r="2" fill="#B8860B" />
              </svg>
            </div>
            InsectaTech
          </NavLink>

          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
            
            {/* Certifications Mega Dropdown */}
            <div 
              className="nav-dropdown-wrapper"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <NavLink 
                to="/certifications" 
                className={({ isActive }) => `nav-link nav-dropdown-trigger ${isActive ? 'active' : ''}`}
                onClick={closeMenu}
              >
                Certifications
                <svg className="dropdown-caret" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </NavLink>

              <div className={`nav-mega-dropdown ${dropdownOpen ? 'show' : ''}`}>
                <div className="dropdown-header">
                  <div className="dropdown-title">Export Certifications & Standards</div>
                  <NavLink to="/certifications" className="dropdown-view-all" onClick={closeMenu}>
                    View All Dossiers &rarr;
                  </NavLink>
                </div>
                
                <div className="dropdown-cert-grid">
                  <NavLink to="/certifications#fssai" className="dropdown-cert-card" onClick={closeMenu}>
                    <div className="dropdown-cert-icon fssai">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <div className="dropdown-cert-info">
                      <div className="dropdown-cert-name">
                        FSSAI Certified
                        <span className="dropdown-badge-tag">Central License</span>
                      </div>
                      <div className="dropdown-cert-desc">Food Safety & Standards Authority of India for export safety.</div>
                    </div>
                  </NavLink>

                  <NavLink to="/certifications#apeda" className="dropdown-cert-card" onClick={closeMenu}>
                    <div className="dropdown-cert-icon apeda">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <div className="dropdown-cert-info">
                      <div className="dropdown-cert-name">
                        APEDA Compliant
                        <span className="dropdown-badge-tag gold">RCMC Reg</span>
                      </div>
                      <div className="dropdown-cert-desc">Agri & Processed Food Products Export Development Authority.</div>
                    </div>
                  </NavLink>

                  <NavLink to="/certifications#usfda" className="dropdown-cert-card" onClick={closeMenu}>
                    <div className="dropdown-cert-icon usfda">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="4" />
                        <path d="M12 8v8M8 12h8" />
                      </svg>
                    </div>
                    <div className="dropdown-cert-info">
                      <div className="dropdown-cert-name">
                        USFDA Compliant
                        <span className="dropdown-badge-tag blue">US FDA Registered</span>
                      </div>
                      <div className="dropdown-cert-desc">United States Food & Drug Admin import safety compliance.</div>
                    </div>
                  </NavLink>

                  <NavLink to="/certifications#fieo" className="dropdown-cert-card" onClick={closeMenu}>
                    <div className="dropdown-cert-icon fieo">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </div>
                    <div className="dropdown-cert-info">
                      <div className="dropdown-cert-name">
                        FIEO Recognized
                        <span className="dropdown-badge-tag purple">Export House</span>
                      </div>
                      <div className="dropdown-cert-desc">Federation of Indian Export Organisations premier member.</div>
                    </div>
                  </NavLink>
                </div>
              </div>
            </div>

            <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Products</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
            <button onClick={handleGetQuote} className="nav-cta">Get a Quote</button>
          </div>

          <div className={`nav-hamburger ${menuOpen ? 'open' : ''}`} onClick={toggleMenu} aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        
        <div className="mobile-dropdown-group">
          <div className="mobile-dropdown-header" onClick={() => setMobileCertOpen(!mobileCertOpen)}>
            <NavLink to="/certifications" onClick={closeMenu}>Certifications</NavLink>
            <button className="mobile-sub-toggle" aria-label="Toggle certification options">
              <svg className={`mobile-caret ${mobileCertOpen ? 'open' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
          <div className={`mobile-sub-links ${mobileCertOpen ? 'open' : ''}`}>
            <NavLink to="/certifications#fssai" onClick={closeMenu}>
              <span className="sub-dot fssai"></span> FSSAI Certified
            </NavLink>
            <NavLink to="/certifications#apeda" onClick={closeMenu}>
              <span className="sub-dot apeda"></span> APEDA Compliant
            </NavLink>
            <NavLink to="/certifications#usfda" onClick={closeMenu}>
              <span className="sub-dot usfda"></span> USFDA Compliant
            </NavLink>
            <NavLink to="/certifications#fieo" onClick={closeMenu}>
              <span className="sub-dot fieo"></span> FIEO Recognized
            </NavLink>
          </div>
        </div>

        <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        <button onClick={handleGetQuote} className="btn btn-primary" style={{ marginTop: '20px' }}>Get a Quote</button>
      </div>
    </>
  );
};

export default Navbar;
