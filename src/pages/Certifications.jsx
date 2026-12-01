import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CERTIFICATIONS = [
  {
    id: 'fssai',
    title: 'FSSAI Certified',
    fullName: 'Food Safety and Standards Authority of India',
    badge: 'Central License No: 13624011000000',
    type: 'Food Safety & Hygiene Standard',
    issuedBy: 'Ministry of Health & Family Welfare, Govt. of India',
    scope: 'Agri Commodities, Animal Feed Ingredients, BSFL Insect Protein & Edible Products',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    description: 'Ensures stringent food safety, hygiene, non-toxicity, and compliance with the Food Safety and Standards Act, 2006 for export-grade commodities.',
    keyPoints: [
      'Comprehensive hygiene & purity verification for human & animal consumption goods',
      'Central Exporter License authorizing global shipments',
      'Regular batch sampling, heavy metal & pesticide residue testing',
      'Traceable farm-to-shipment documentation'
    ],
    status: 'Verified & Active',
    color: '#2E7D32'
  },
  {
    id: 'apeda',
    title: 'APEDA Compliant',
    fullName: 'Agricultural & Processed Food Products Export Development Authority',
    badge: 'RCMC Registration Exporter',
    type: 'Agri & Food Export Authorization',
    issuedBy: 'Ministry of Commerce & Industry, Govt. of India',
    scope: 'Agri Commodities, Grains, DDGS, Spices & Processed Agri-Produce',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
        <path d="M12 6v6l4 2" />
        <path d="M7 15.5c2-1 4-1 6 0s4 1 6 0" />
      </svg>
    ),
    description: 'Recognizes InsectaTech Exports as an authorized premier exporter of agricultural produce and value-added agri commodities meeting international quality benchmarks.',
    keyPoints: [
      'Export authorization for scheduled agricultural commodities',
      'Strict adherence to phyto-sanitary standards and moisture limits',
      'Direct integration with Indian agricultural supply chains',
      'Fumigation & phytosanitary certification compliance per consignment'
    ],
    status: 'Verified & Active',
    color: '#B8860B'
  },
  {
    id: 'usfda',
    title: 'USFDA Compliant',
    fullName: 'United States Food and Drug Administration',
    badge: 'US FDA Facility Registered',
    type: 'US Import Safety & Quality Standards',
    issuedBy: 'U.S. Department of Health and Human Services',
    scope: 'Food, Feed Ingredients, Botanicals & Healthcare Product Exports to North America',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </svg>
    ),
    description: 'Complies with US Food Safety Modernization Act (FSMA) requirements, foreign supplier verification, and US FDA food facility registration standards.',
    keyPoints: [
      'FDA Food Facility Registration for global market access',
      'FSMA compliant hazard analysis & preventive controls',
      'Prior Notice documentation & FDA import protocol compliance',
      'Zero-tolerance policy for prohibited contaminants and heavy metals'
    ],
    status: 'Verified & Active',
    color: '#1565C0'
  },
  {
    id: 'fieo',
    title: 'FIEO Recognized',
    fullName: 'Federation of Indian Export Organisations',
    badge: 'Premier Export House Member',
    type: 'Apex Foreign Trade Certification',
    issuedBy: 'Set up by Ministry of Commerce, Govt. of India',
    scope: 'Multi-Sector Merchant Exporting (Agri, Bio-Energy, Feed, Textiles, Industrial Goods)',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    description: 'Provides official backing and global trade accreditation for InsectaTech Exports across all 6 industry verticals as an apex Indian export enterprise.',
    keyPoints: [
      'Government of India recognized foreign trade member',
      'Adherence to International Chamber of Commerce export norms',
      'Fast-track customs clearance & streamlined export documentation',
      'Global trade resolution and bilateral trade agreement compliance'
    ],
    status: 'Verified & Active',
    color: '#6A1B9A'
  }
];

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const match = CERTIFICATIONS.find(c => c.id === hash.toLowerCase());
      if (match) {
        setSelectedCert(match);
      }
    }
  }, []);

  const openModal = (cert) => {
    setSelectedCert(cert);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedCert(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="certifications-page">
      {/* Hero Section */}
      <section className="cert-hero">
        <div className="container text-center">
          <div className="section-label reveal" style={{ justifyContent: 'center' }}>
            Trust & Regulatory Accreditation
          </div>
          <h1 className="section-heading reveal">
            Certified for <span className="text-accent">Global Excellence</span>
          </h1>
          <p className="section-description reveal mx-auto text-center" style={{ maxWidth: '720px' }}>
            InsectaTech Exports maintains gold-standard certifications from leading international trade, food safety, and regulatory authorities. Every shipment is backed by verified compliance.
          </p>

          <div className="cert-hero-badges reveal stagger-1">
            {CERTIFICATIONS.map(cert => (
              <a 
                href={`#${cert.id}`} 
                key={cert.id} 
                className="cert-hero-pill"
                onClick={(e) => {
                  e.preventDefault();
                  openModal(cert);
                }}
              >
                <span className="cert-pill-dot" style={{ background: cert.color }}></span>
                <span className="cert-pill-name">{cert.title.split(' ')[0]}</span>
                <span className="cert-pill-badge">{cert.badge}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Certification Showcase */}
      <section className="section" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <div className="cert-grid-main">
            {CERTIFICATIONS.map((cert, index) => (
              <div 
                key={cert.id} 
                id={cert.id}
                className={`cert-card-luxury reveal stagger-${(index % 4) + 1}`}
              >
                <div className="cert-card-header">
                  <div className="cert-icon-wrapper" style={{ color: cert.color, background: `${cert.color}12`, borderColor: `${cert.color}30` }}>
                    {cert.icon}
                  </div>
                  <div className="cert-status-tag">
                    <span className="status-pulse" style={{ background: cert.color }}></span>
                    {cert.status}
                  </div>
                </div>

                <div className="cert-card-body">
                  <span className="cert-authority-type">{cert.type}</span>
                  <h3 className="cert-card-title">{cert.title}</h3>
                  <div className="cert-full-name">{cert.fullName}</div>
                  
                  <div className="cert-badge-ribbon" style={{ borderLeftColor: cert.color }}>
                    <strong>Credential Tag:</strong> {cert.badge}
                  </div>

                  <p className="cert-card-desc">{cert.description}</p>

                  <div className="cert-scope-box">
                    <span className="cert-scope-label">Export Scope:</span>
                    <span className="cert-scope-text">{cert.scope}</span>
                  </div>

                  <div className="cert-highlights-list">
                    {cert.keyPoints.slice(0, 3).map((pt, idx) => (
                      <div key={idx} className="cert-check-item">
                        <svg className="cert-check-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cert-card-footer">
                  <button 
                    onClick={() => openModal(cert)} 
                    className="btn-cert-modal"
                    style={{ '--cert-color': cert.color }}
                  >
                    <span>View Compliance Dossier</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Audit Protocol Section */}
      <section className="section" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '50px' }}>
            <div className="section-label reveal" style={{ justifyContent: 'center' }}>Quality Assurance Framework</div>
            <h2 className="section-heading reveal">How We Guarantee <span className="text-accent">Zero Defect Exports</span></h2>
            <p className="section-description reveal mx-auto text-center">
              Our 4-tier quality assurance protocol integrates certified lab analysis, phytosanitary audits, and regulatory tracking before goods leave Hyderabad ports.
            </p>
          </div>

          <div className="qa-steps-grid">
            <div className="qa-step-card reveal stagger-1">
              <div className="qa-step-num">01</div>
              <h4>Raw Material Sampling</h4>
              <p>Batches tested for moisture content, purity, heavy metals, and microbiological standards in FSSAI-accredited laboratories.</p>
            </div>
            <div className="qa-step-card reveal stagger-2">
              <div className="qa-step-num">02</div>
              <h4>Fumigation & Phytosanitary</h4>
              <p>Mandatory phytosanitary inspections and quarantine treatments per APEDA & importing country requirements.</p>
            </div>
            <div className="qa-step-card reveal stagger-3">
              <div className="qa-step-num">03</div>
              <h4>USFDA & FIEO Clearance</h4>
              <p>Documentation prior notice filing, HS code verification, and international tariff bill matching for seamless customs entry.</p>
            </div>
            <div className="qa-step-card reveal stagger-4">
              <div className="qa-step-num">04</div>
              <h4>Container Seal & Tracking</h4>
              <p>Tamper-proof container sealing with digital batch tracking logs sent directly to global buyers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2 className="cta-heading reveal">Require Verified Compliance Documents for Your Order?</h2>
            <p className="cta-text reveal stagger-1" style={{ maxWidth: '640px', margin: '0 auto 24px' }}>
              We provide full COA (Certificate of Analysis), FSSAI central license copies, APEDA RCMC proofs, and phytosanitary certificates with every commercial quotation.
            </p>
            <div className="reveal stagger-2" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-white">
                Request Certificates & Quote
              </Link>
              <Link to="/products" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff' }}>
                Explore Certified Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Certification Detail Modal */}
      {selectedCert && (
        <div className="cert-modal-backdrop" onClick={closeModal}>
          <div className="cert-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={closeModal} aria-label="Close modal">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="cert-modal-header" style={{ borderBottomColor: `${selectedCert.color}25` }}>
              <div className="cert-modal-icon" style={{ color: selectedCert.color, background: `${selectedCert.color}15` }}>
                {selectedCert.icon}
              </div>
              <div>
                <span className="cert-modal-type">{selectedCert.type}</span>
                <h3 className="cert-modal-title">{selectedCert.title}</h3>
                <div className="cert-modal-issued">Issuing Body: {selectedCert.issuedBy}</div>
              </div>
            </div>

            <div className="cert-modal-body">
              <div className="cert-modal-badge" style={{ background: `${selectedCert.color}10`, color: selectedCert.color, borderColor: `${selectedCert.color}30` }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-5.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
                </svg>
                <span>{selectedCert.badge}</span>
              </div>

              <div className="cert-modal-section">
                <h4>Compliance & Standard Overview</h4>
                <p>{selectedCert.description}</p>
              </div>

              <div className="cert-modal-section">
                <h4>Product & Vertical Coverage</h4>
                <p className="cert-modal-scope-box">{selectedCert.scope}</p>
              </div>

              <div className="cert-modal-section">
                <h4>Verified Protocol Checklist</h4>
                <ul className="cert-modal-checklist">
                  {selectedCert.keyPoints.map((pt, idx) => (
                    <li key={idx}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={selectedCert.color} strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="cert-modal-footer">
              <Link to="/contact" onClick={closeModal} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Request {selectedCert.title.split(' ')[0]} Verified Specification Sheet
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Certifications;
