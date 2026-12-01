import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import useScrollReveal from '../hooks/useScrollReveal';
import { PRODUCT_SECTORS, SUMMER_2026_HIGHLIGHTS } from '../data/productsData';

const Products = () => {
  useScrollReveal();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const hashId = hash ? hash.substring(1) : '';
  const [expandedSpecs, setExpandedSpecs] = useState({
    agri: true,
    packaging: true,
  });

  useEffect(() => {
    if (hashId) {
      setTimeout(() => {
        const element = document.getElementById(hashId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 400);
    }
  }, [hashId]);

  const scrollToSection = (id) => {
    setExpandedSpecs((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const toggleSpecs = (id) => {
    setExpandedSpecs((prev) => {
      const current = prev[id] ?? (id === hashId);
      return { ...prev, [id]: !current };
    });
  };

  const handleRequestQuote = (sectorId) => {
    const query = sectorId ? `?category=${encodeURIComponent(sectorId)}` : '';
    navigate(`/contact${query}`);
    setTimeout(() => {
      const form = document.getElementById('contact-form');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  return (
    <>
      <Helmet>
        <title>Export Products | Fresh Mangoes, Eco Tableware, Kitchen Machinery, Brass & More — InsectaTech Exports</title>
        <meta
          name="description"
          content="Explore InsectaTech Exports' 9-sector catalog: Fresh Indian Mangoes, bagasse tableware, wooden cutlery, IML containers, SS 304 tilting grinders, brass temple idols, cotton dhotis, Rice DDGS & Ayurveda. APEDA, FSSAI & USFDA compliant."
        />
        <link rel="canonical" href="https://insectatechexports.com/products" />
        <meta property="og:url" content="https://insectatechexports.com/products" />
        <meta property="og:title" content="Export Products | InsectaTech Exports — 9 Sector Portfolio" />
        <meta
          property="og:description"
          content="Fresh Indian mangoes, eco-friendly bagasse tableware, IML packaging, commercial kitchen machinery, brass handicrafts, cotton textiles & agri commodities exported worldwide."
        />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://insectatechexports.com/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://insectatechexports.com/products' },
          ],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'InsectaTech Exports — Product Categories',
          itemListElement: PRODUCT_SECTORS.map((sector, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${sector.title} ${sector.accentTitle}`,
            url: `https://insectatechexports.com/products#${sector.id}`,
            description: sector.homeExcerpt,
          })),
        })}</script>
      </Helmet>

      <style>{`
        .product-nav {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: clamp(36px, 5vw, 56px);
          padding-bottom: 24px;
          border-bottom: 1px solid var(--color-border-light);
        }
        .product-nav button {
          font-family: var(--font-accent);
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 10px 18px;
          border-radius: var(--radius-full);
          border: 1.5px solid var(--color-border);
          color: var(--color-text-secondary);
          transition: all 0.3s ease;
          background: transparent;
        }
        .product-nav button:hover {
          background: var(--color-accent);
          color: var(--color-white);
          border-color: var(--color-accent);
        }
      `}</style>

      <section className="page-header">
        <div className="container">
          <div className="breadcrumb reveal">
            <Link to="/">Home</Link><span className="sep">/</span><span className="current">Products</span>
          </div>
          <h1 className="reveal">Our Product <span className="text-accent"><em>Portfolio</em></span></h1>
          <p className="section-description reveal stagger-1" style={{ marginTop: '20px' }}>
            Nine diverse export sectors, one unwavering standard of quality — from Summer 2026 fresh Indian mangoes and sustainable tableware to commercial kitchen machinery, brass handicrafts, and agri commodities.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'clamp(40px, 5vw, 72px)' }}>
        <div className="container">
          {/* Summer 2026 Verified Export Shipments */}
          <div className="export-highlights-strip reveal">
            <div className="export-highlights-header">
              <div className="section-label" style={{ marginBottom: '8px' }}>Summer 2026 Track Record</div>
              <h2 className="export-highlights-title">Recent Verified <span className="text-accent">Export Shipments</span></h2>
            </div>
            <div className="export-highlights-grid">
              {SUMMER_2026_HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="export-highlight-card"
                  onClick={() => scrollToSection(item.sectorId)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      scrollToSection(item.sectorId);
                    }
                  }}
                >
                  <span className="export-highlight-badge">{item.badge}</span>
                  <h3>{item.title}</h3>
                  <p className="export-highlight-route">{item.route}</p>
                  <p className="export-highlight-metrics">{item.metrics}</p>
                  <span className="export-highlight-link">
                    Explore sector
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Sector Quick Navigation */}
          <div className="product-nav reveal">
            {PRODUCT_SECTORS.map((sector) => (
              <button key={sector.id} onClick={() => scrollToSection(sector.id)}>
                {sector.num}. {sector.navLabel}
              </button>
            ))}
          </div>

          {/* Product Sectors */}
          {PRODUCT_SECTORS.map((sector, index) => {
            const isReverse = index % 2 === 1;
            const isExpanded = expandedSpecs[sector.id] ?? (sector.id === hashId);

            return (
              <div className="product-detail-section" id={sector.id} key={sector.id}>
                <div className={`product-detail-grid ${isReverse ? 'reverse' : ''}`}>
                  <div className={`product-detail-image ${isReverse ? 'reveal-right' : 'reveal-left'}`}>
                    <img
                      src={sector.image}
                      alt={sector.imageAlt}
                      width="800"
                      height="600"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <div className="section-label reveal">{sector.num}</div>
                    <h2 className="section-heading reveal">
                      {sector.title} <span className="text-accent">{sector.accentTitle}</span>
                    </h2>
                    <p className="reveal stagger-1" style={{ marginBottom: '16px' }}>
                      {sector.description}
                    </p>
                    <div className="product-list reveal stagger-2">
                      {sector.tags.map((tag) => (
                        <span className="product-tag" key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="spec-action-row reveal stagger-3">
                      {sector.specGroups && sector.specGroups.length > 0 && (
                        <button
                          type="button"
                          className={`spec-toggle-btn ${isExpanded ? 'active' : ''}`}
                          onClick={() => toggleSpecs(sector.id)}
                          aria-expanded={isExpanded}
                        >
                          <span>{isExpanded ? 'Hide Export Specs & SKUs' : 'View Export Specs & SKUs'}</span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            width="16"
                            height="16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      )}
                      <button
                        type="button"
                        className="spec-quote-link"
                        onClick={() => handleRequestQuote(sector.id)}
                      >
                        Request Bulk Quote
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {sector.specGroups && sector.specGroups.length > 0 && isExpanded && (
                  <div className="spec-drawer">
                    <div className="spec-groups-grid">
                      {sector.specGroups.map((group) => (
                        <div className="spec-group-card" key={group.heading}>
                          <h3 className="spec-group-heading">{group.heading}</h3>
                          <ul className="spec-item-list">
                            {group.items.map((item) => (
                              <li className="spec-item-row" key={item.name}>
                                <div className="spec-item-top">
                                  <span className="spec-item-name">{item.name}</span>
                                  {item.hsn && <span className="spec-hsn-badge">HSN {item.hsn}</span>}
                                </div>
                                {item.spec && <p className="spec-item-detail">{item.spec}</p>}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-heading reveal">Interested in <br /><em>Our Products?</em></h2>
            <p className="cta-text reveal stagger-1">
              Get detailed product specifications, HSN documentation, private-label options, and FOB/CIF pricing. Our export team is ready to assist you.
            </p>
            <div className="reveal stagger-2" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => handleRequestQuote('')} className="btn btn-white" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                Request a Quote
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </button>
              <a href="mailto:info@insectatechexports.com" className="btn btn-white-outline">Email Us Directly</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;
