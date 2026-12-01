import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Users,
  CalendarCheck,
  MapPin,
  LineChart,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Clock,
  Check,
  ChevronRight,
  Menu,
  X,
  PhoneCall,
  Activity,
  Sparkles,
  Search,
  Loader2,
  AlertCircle
} from 'lucide-react';
import propertyService from '../../services/propertyService';
import { formatCurrency } from '../../utils/formatters';
import '../../styles/landing.css';

export const PublicNavbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (targetId.startsWith('/')) {
      navigate(targetId);
      return;
    }
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="hously-navbar" aria-label="Main Navigation">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="brand-logo-icon">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <span className="brand-text">
            Hously <span className="brand-badge">CRM</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-nav desktop-only">
          <li><a href="#home" onClick={(e) => handleNav(e, 'home')}>Home</a></li>
          <li><a href="#features" onClick={(e) => handleNav(e, 'features')}>Features</a></li>
          <li><a href="#properties-showcase" onClick={(e) => handleNav(e, 'properties-showcase')}>Properties</a></li>
          <li><a href="#how-it-works" onClick={(e) => handleNav(e, 'how-it-works')}>How It Works</a></li>
          <li><a href="#about" onClick={(e) => handleNav(e, 'about')}>About</a></li>
          <li><a href="#dashboard-showcase" onClick={(e) => handleNav(e, 'dashboard-showcase')}>Dashboard</a></li>
        </ul>

        {/* Auth CTA */}
        <div className="navbar-actions desktop-only">
          <Link to="/login" className="btn-nav-login">Login</Link>
          <Link to="/register" className="btn-nav-register">
            Get Started <ArrowRight className="w-4 h-4 ml-1 inline" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <ul className="mobile-nav-links">
            <li><a href="#home" onClick={(e) => handleNav(e, 'home')}>Home</a></li>
            <li><a href="#features" onClick={(e) => handleNav(e, 'features')}>Features</a></li>
            <li><a href="#properties-showcase" onClick={(e) => handleNav(e, 'properties-showcase')}>Properties</a></li>
            <li><a href="#how-it-works" onClick={(e) => handleNav(e, 'how-it-works')}>How It Works</a></li>
            <li><a href="#about" onClick={(e) => handleNav(e, 'about')}>About</a></li>
            <li><a href="#dashboard-showcase" onClick={(e) => handleNav(e, 'dashboard-showcase')}>Dashboard</a></li>
          </ul>
          <div className="mobile-auth-actions">
            <Link to="/login" className="btn-nav-login block text-center" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            <Link to="/register" className="btn-nav-register block text-center" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

/* Realistic CRM Interactive Hero Mockup Component */
const HeroCrmPreview = () => {
  return (
    <div className="hero-dashboard-window">
      <div className="window-header">
        <div className="window-dots">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>
        <div className="window-search-bar">
          <Search size={13} className="search-icon" />
          <span>Search properties, buyer leads, site visits...</span>
        </div>
        <div className="window-user-profile">
          <span className="avatar-initials">VK</span>
          <span className="live-indicator"></span>
        </div>
      </div>

      <div className="preview-main-body">
        {/* Mini Sidebar */}
        <aside className="preview-sidebar">
          <div className="sidebar-group-title">MAIN MENU</div>
          <div className="sidebar-item active">
            <LineChart size={14} />
            <span>Overview</span>
          </div>
          <div className="sidebar-item">
            <Building2 size={14} />
            <span>Properties</span>
            <span className="item-count">124</span>
          </div>
          <div className="sidebar-item">
            <Users size={14} />
            <span>Leads</span>
            <span className="item-count count-highlight">87</span>
          </div>
          <div className="sidebar-item">
            <CalendarCheck size={14} />
            <span>Follow-ups</span>
            <span className="item-count">5</span>
          </div>
          <div className="sidebar-item">
            <MapPin size={14} />
            <span>Site Visits</span>
          </div>

          <div className="sidebar-bottom-badge">
            <Sparkles size={12} className="text-amber-500" />
            <span>Real Estate CRM v2.4</span>
          </div>
        </aside>

        {/* Dashboard Content */}
        <div className="preview-content-area">
          <div className="content-top-header">
            <div>
              <h4 className="preview-heading">Operations Overview</h4>
              <p className="preview-subtext">Live real-time pipeline and property status</p>
            </div>
            <div className="header-status-pill">
              <span className="pulse-dot"></span>
              Live Sync
            </div>
          </div>

          {/* Metric Cards Row */}
          <div className="preview-metrics-grid">
            <div className="preview-metric-card">
              <div className="metric-header">
                <span className="metric-title">Total Properties</span>
                <div className="metric-icon-box bg-blue">
                  <Building2 size={14} />
                </div>
              </div>
              <div className="metric-value">124</div>
              <div className="metric-trend positive">
                <TrendingUp size={12} /> +12% this month
              </div>
            </div>

            <div className="preview-metric-card">
              <div className="metric-header">
                <span className="metric-title">Total Leads</span>
                <div className="metric-icon-box bg-navy">
                  <Users size={14} />
                </div>
              </div>
              <div className="metric-value">87</div>
              <div className="metric-trend positive">
                <TrendingUp size={12} /> +24 new today
              </div>
            </div>

            <div className="preview-metric-card">
              <div className="metric-header">
                <span className="metric-title">Active Inquiries</span>
                <div className="metric-icon-box bg-emerald">
                  <Activity size={14} />
                </div>
              </div>
              <div className="metric-value">34</div>
              <div className="metric-trend">High engagement</div>
            </div>

            <div className="preview-metric-card">
              <div className="metric-header">
                <span className="metric-title">Follow-ups Due</span>
                <div className="metric-icon-box bg-amber">
                  <Clock size={14} />
                </div>
              </div>
              <div className="metric-value text-amber">5</div>
              <div className="metric-trend urgent">Needs attention today</div>
            </div>
          </div>

          {/* Mini Table & Activity Panel */}
          <div className="preview-split-grid">
            {/* Recent Leads Table */}
            <div className="preview-table-card">
              <div className="table-card-header">
                <span className="table-card-title">Recent Inquiries</span>
                <span className="table-action-link">View All</span>
              </div>
              <table className="preview-table">
                <thead>
                  <tr>
                    <th>Lead Name</th>
                    <th>Interest</th>
                    <th>Stage</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="table-lead-info">
                        <span className="lead-avatar">RS</span>
                        <div>
                          <div className="lead-name">Rajesh Sharma</div>
                          <div className="lead-budget">₹1.85 Cr • 3 BHK</div>
                        </div>
                      </div>
                    </td>
                    <td>High-Rise Penthouse</td>
                    <td><span className="status-badge badge-negotiation">Negotiation</span></td>
                    <td><span className="action-pill">Call</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="table-lead-info">
                        <span className="lead-avatar">AP</span>
                        <div>
                          <div className="lead-name">Ananya Patel</div>
                          <div className="lead-budget">₹85 L • Commercial</div>
                        </div>
                      </div>
                    </td>
                    <td>Metro Tower Suite</td>
                    <td><span className="status-badge badge-visit">Site Visit</span></td>
                    <td><span className="action-pill">WhatsApp</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="table-lead-info">
                        <span className="lead-avatar">VM</span>
                        <div>
                          <div className="lead-name">Vikram Mehta</div>
                          <div className="lead-budget">₹3.2 Cr • Villa</div>
                        </div>
                      </div>
                    </td>
                    <td>Palm Ocean Crest</td>
                    <td><span className="status-badge badge-new">New Lead</span></td>
                    <td><span className="action-pill">Schedule</span></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Upcoming Activities Panel */}
            <div className="preview-activity-card">
              <div className="table-card-header">
                <span className="table-card-title">Today's Schedule</span>
                <span className="badge-count">3 Pending</span>
              </div>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-time-col">
                    <span className="time-main">11:30 AM</span>
                    <span className="time-sub">Confirmed</span>
                  </div>
                  <div className="activity-detail-col">
                    <div className="activity-title">Site Visit with Rajesh S.</div>
                    <div className="activity-desc">Skyline Luxury Residences, Flat 1402</div>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-time-col">
                    <span className="time-main">02:15 PM</span>
                    <span className="time-sub">Phone Call</span>
                  </div>
                  <div className="activity-detail-col">
                    <div className="activity-title">Payment Discussion</div>
                    <div className="activity-desc">Follow-up with Ananya Patel (Commercial)</div>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-time-col">
                    <span className="time-main">04:45 PM</span>
                    <span className="time-sub">Meeting</span>
                  </div>
                  <div className="activity-detail-col">
                    <div className="activity-title">Booking Agreement Sign</div>
                    <div className="activity-desc">Crest Villa #4 • Token Received</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const currentYear = new Date().getFullYear();

const LandingPage = () => {
  const [showcaseProperties, setShowcaseProperties] = useState([]);
  const [showcaseLoading, setShowcaseLoading] = useState(true);
  const [showcaseError, setShowcaseError] = useState(null);

  useEffect(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.body.classList.add('reduce-motion');
    }

    // Fetch real properties from MySQL for the public showcase
    let isMounted = true;
    setShowcaseLoading(true);
    setShowcaseError(null);

    propertyService.getPublicShowcase()
      .then((data) => {
        if (isMounted) {
          setShowcaseProperties(data.slice(0, 3));
          setShowcaseLoading(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load showcase properties:', err);
        if (isMounted) {
          setShowcaseError('Unable to load properties from catalog. Please refresh or try again later.');
          setShowcaseLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="landing-page-root" id="home">
      <PublicNavbar />

      {/* 4. HERO SECTION */}
      <section className="hously-hero-section">
        <div className="hero-container">
          <div className="hero-grid">
            {/* Left Content */}
            <div className="hero-text-block">
              <div className="hero-eyebrow">
                <span className="eyebrow-dot"></span>
                REAL ESTATE CRM PLATFORM
              </div>
              <h1 className="hero-headline">
                Manage Your Real Estate Business with Clarity
              </h1>
              <p className="hero-lead-text">
                Keep your properties, leads, customer conversations and follow-ups organized in one powerful workspace.
              </p>
              
              <div className="hero-cta-group">
                <Link to="/register" className="btn-primary-hero">
                  Get Started <ArrowRight className="w-5 h-5 ml-1 inline" />
                </Link>
                <button
                  type="button"
                  className="btn-outline-hero"
                  onClick={() => {
                    const el = document.getElementById('features');
                    if (el) {
                      const navOffset = 70;
                      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
                      window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
                    }
                  }}
                >
                  Explore Features
                </button>
              </div>

              <div className="hero-supporting-badge">
                <CheckCircle2 size={16} className="text-blue-600" />
                <span>Built for modern real-estate teams</span>
              </div>
            </div>

            {/* Right Side CRM Dashboard Preview */}
            <div className="hero-visual-block">
              <HeroCrmPreview />
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROPERTY SHOWCASE SECTION */}
      <section className="hously-section property-showcase-section" id="properties-showcase">
        <div className="section-container">
          <div className="section-header-center">
            <span className="section-kicker">PROPERTY MANAGEMENT</span>
            <h2 className="section-heading">A Smarter Way to Manage Your Properties</h2>
            <p className="section-subtitle">
              Keep your property listings organized and accessible from one central workspace.
            </p>
          </div>

          {/* Dynamic Real Properties Showcase from MySQL */}
          {showcaseLoading ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px 20px',
              color: 'var(--text-secondary)'
            }}>
              <Loader2 className="animate-spin text-blue-600" size={36} style={{ marginBottom: '12px' }} />
              <p style={{ fontWeight: '600', fontSize: '1rem' }}>Loading featured properties from catalog...</p>
            </div>
          ) : showcaseError ? (
            <div style={{
              padding: '24px',
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: '12px',
              textAlign: 'center',
              maxWidth: '600px',
              margin: '0 auto 2.5rem'
            }}>
              <AlertCircle size={28} className="text-red-500" style={{ margin: '0 auto 8px' }} />
              <p style={{ color: '#991B1B', fontWeight: '600', fontSize: '0.95rem' }}>{showcaseError}</p>
              <button
                onClick={() => window.location.reload()}
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '12px' }}
              >
                Retry
              </button>
            </div>
          ) : showcaseProperties.length === 0 ? (
            <div style={{
              padding: '40px 20px',
              textAlign: 'center',
              background: '#F8FAFC',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              margin: '0 auto 2.5rem',
              maxWidth: '600px'
            }}>
              <Building2 size={36} className="text-slate-400" style={{ margin: '0 auto 10px' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0B192C' }}>No Available Properties Listed</h3>
              <p style={{ fontSize: '0.9rem', color: '#64748B', marginTop: '4px' }}>
                Active properties added in the CRM will automatically appear here.
              </p>
            </div>
          ) : (
            <div className="property-cards-grid">
              {showcaseProperties.map((prop) => {
                // Ensure proper image URL handling (array or comma-string or JSON)
                let imageUrl = '';
                if (Array.isArray(prop.images) && prop.images.length > 0) {
                  imageUrl = prop.images[0];
                } else if (typeof prop.images === 'string' && prop.images) {
                  try {
                    const parsed = JSON.parse(prop.images);
                    imageUrl = Array.isArray(parsed) ? parsed[0] : prop.images;
                  } catch {
                    imageUrl = prop.images.split(',')[0]?.trim();
                  }
                }

                // Fallback luxury placeholder if no image exists
                const displayImage = imageUrl || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80';
                const statusBadgeClass = prop.purpose === 'Buy' ? 'available' : 'leasing';
                const purposeLabel = prop.purpose === 'Buy' ? 'For Sale' : 'For Lease';

                return (
                  <div className="property-card" key={prop.id}>
                    <div className="property-illustration-wrapper">
                      <img
                        src={displayImage}
                        alt={prop.title}
                        className="property-card-cover-image"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80';
                        }}
                      />
                      <div className="property-type-tag">{prop.type || 'Property'}</div>
                    </div>
                    <div className="property-card-content">
                      <div className="property-meta-row">
                        <span className={`property-status-badge ${statusBadgeClass}`}>
                          {purposeLabel}
                        </span>
                        <span className="property-units">
                          {prop.bhk > 0 ? `${prop.bhk} BHK` : 'Grade-A'}
                        </span>
                      </div>
                      <h3 className="property-name" title={prop.title}>
                        {prop.title}
                      </h3>
                      <div className="property-location">
                        <MapPin size={14} className="text-slate-400 mr-1 inline" />
                        <span>{prop.location}</span>
                      </div>
                      <div className="property-specs">
                        <span className="property-price-highlight" style={{ fontWeight: '700', color: 'var(--hously-blue)' }}>
                          {formatCurrency(prop.price)}
                          {prop.purpose === 'Rent' && <small style={{ fontSize: '0.75rem', color: '#64748B' }}> /mo</small>}
                        </span>
                        <span className="dot-sep">•</span>
                        <span>{prop.area ? `${prop.area} sq.ft` : 'Spacious'}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="property-showcase-cta">
            <Link to="/properties" className="btn-primary-action">
              Manage Your Properties <ChevronRight size={18} className="ml-1 inline" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FEATURES SECTION */}
      <section className="hously-section features-section" id="features">
        <div className="section-container">
          <div className="section-header-center">
            <span className="section-kicker">CORE CAPABILITIES</span>
            <h2 className="section-heading">Everything Your Real Estate Business Needs</h2>
            <p className="section-subtitle">
              Manage properties, customers and daily activities with one connected CRM platform.
            </p>
          </div>

          <div className="features-grid-3x2">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="feature-title">Property Management</h3>
              <p className="feature-description">
                Add, edit and track property listings with complete status visibility. Keep inventory, configuration, and unit availability always current.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="feature-title">Lead Management</h3>
              <p className="feature-description">
                Organize enquiries, track lead stages and manage customer priorities. Categorize potential buyers and investors with zero missed opportunities.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <CalendarCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="feature-title">Follow-up Management</h3>
              <p className="feature-description">
                Schedule calls, meetings and reminders for timely follow-ups. Set automated reminders to maintain constant engagement with hot prospects.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="feature-title">Site Visit Management</h3>
              <p className="feature-description">
                Arrange property visits, link them to leads and record feedback. Coordinate site tours smoothly with prospective home buyers.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <MessageSquare className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="feature-title">Customer Communication</h3>
              <p className="feature-description">
                Call, WhatsApp or email customers directly from the CRM. Maintain a unified chronological history of all interactions and client discussions.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <LineChart className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="feature-title">Dashboard &amp; Analytics</h3>
              <p className="feature-description">
                View important metrics, lead activity and property performance. Access actionable summaries to guide deal closures and team targets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS SECTION */}
      <section className="hously-section how-it-works-section" id="how-it-works">
        <div className="section-container">
          <div className="section-header-center">
            <span className="section-kicker">STREAMLINED PROCESS</span>
            <h2 className="section-heading">Simple Steps. Smarter Management.</h2>
            <p className="section-subtitle">
              Accelerate your sales pipeline with an intuitive three-step operating framework.
            </p>
          </div>

          <div className="workflow-steps-grid">
            <div className="workflow-step-card">
              <div className="step-badge">01</div>
              <h3 className="step-title">Add Your Properties</h3>
              <p className="step-description">
                Bring your property listings together and keep information organized. Record specifications, pricing, configurations, and availability in minutes.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-badge">02</div>
              <h3 className="step-title">Manage Your Leads</h3>
              <p className="step-description">
                Track enquiries, customer preferences and lead stages from one place. Qualify prospect interest, set budget parameters, and tag key decision-makers.
              </p>
            </div>

            <div className="workflow-step-card">
              <div className="step-badge">03</div>
              <h3 className="step-title">Follow Up and Close Deals</h3>
              <p className="step-description">
                Schedule calls, meetings and site visits while keeping every interaction recorded. Convert prospects into buyers with timely, personalized touchpoints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. ABOUT HOUSLY CRM SECTION */}
      <section className="hously-section about-section" id="about">
        <div className="section-container">
          <div className="about-split-layout">
            <div className="about-text-column">
              <span className="section-kicker">ABOUT HOUSLY CRM</span>
              <h2 className="section-heading">Built to Simplify Real Estate Management</h2>
              <p className="about-lead-paragraph">
                Hously CRM brings property management, lead tracking, customer communication and follow-up activities together in one organized workspace.
              </p>

              <div className="about-benefits-list">
                <div className="benefit-item">
                  <div className="benefit-icon-circle">
                    <Check size={18} />
                  </div>
                  <div>
                    <h4 className="benefit-title">Simplified property workflows</h4>
                    <p className="benefit-text">Eliminate disorganized spreadsheets and fragmented records with a single structured inventory database.</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <div className="benefit-icon-circle">
                    <Check size={18} />
                  </div>
                  <div>
                    <h4 className="benefit-title">Better lead organization</h4>
                    <p className="benefit-text">Filter, tag, and segment prospects according to location preferences, budget tiers, and buying readiness.</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <div className="benefit-icon-circle">
                    <Check size={18} />
                  </div>
                  <div>
                    <h4 className="benefit-title">Centralized customer interactions</h4>
                    <p className="benefit-text">Keep track of every customer phone call, WhatsApp conversation, site visit feedback, and negotiation note.</p>
                  </div>
                </div>

                <div className="benefit-item">
                  <div className="benefit-icon-circle">
                    <Check size={18} />
                  </div>
                  <div>
                    <h4 className="benefit-title">All business information in one place</h4>
                    <p className="benefit-text">Give your entire sales team instant visibility into available units, active negotiations, and pending follow-ups.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CSS-based CRM Architectural Illustration Component */}
            <div className="about-graphic-column">
              <div className="about-crm-illustration-box">
                <div className="crm-illustration-card main-card">
                  <div className="illustration-card-header">
                    <Building2 className="w-5 h-5 text-blue-600" />
                    <span>Hously Central Workspace</span>
                  </div>
                  <div className="illustration-grid-stats">
                    <div className="stat-pill">
                      <span className="pill-number">100%</span>
                      <span className="pill-label">Synchronized</span>
                    </div>
                    <div className="stat-pill">
                      <span className="pill-number">0</span>
                      <span className="pill-label">Lost Leads</span>
                    </div>
                    <div className="stat-pill">
                      <span className="pill-number">3x</span>
                      <span className="pill-label">Faster Deals</span>
                    </div>
                  </div>
                  <div className="illustration-workflow-preview">
                    <div className="workflow-row">
                      <span className="badge-crm lead">New Inquiry</span>
                      <ArrowRight size={14} className="text-slate-400" />
                      <span className="badge-crm visit">Site Visit</span>
                      <ArrowRight size={14} className="text-slate-400" />
                      <span className="badge-crm closed">Deal Closed</span>
                    </div>
                  </div>
                </div>

                <div className="crm-floating-pill pill-top">
                  <PhoneCall size={14} className="text-emerald-500 mr-2" />
                  <span>WhatsApp &amp; Call logging connected</span>
                </div>

                <div className="crm-floating-pill pill-bottom">
                  <CalendarCheck size={14} className="text-blue-500 mr-2" />
                  <span>Automated follow-up reminders active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. CRM DASHBOARD SHOWCASE */}
      <section className="hously-section dashboard-showcase-section" id="dashboard-showcase">
        <div className="section-container">
          <div className="section-header-center">
            <span className="section-kicker">EXECUTIVE WORKSPACE</span>
            <h2 className="section-heading">A Clear View of Your Real Estate Operations</h2>
            <p className="section-subtitle">
              Experience the clarity and precision of a platform crafted specifically for high-performing property consultants.
            </p>
          </div>

          <div className="full-dashboard-showcase-container">
            <div className="showcase-disclaimer-tag">
              <span>* Illustrative interactive product preview with sample data</span>
            </div>

            <div className="showcase-dashboard-frame">
              {/* Metric bar */}
              <div className="showcase-metrics-bar">
                <div className="showcase-metric-box">
                  <div className="box-label">Total Properties</div>
                  <div className="box-number">124</div>
                  <div className="box-subtext text-emerald-600">82 Available • 42 Sold</div>
                </div>
                <div className="showcase-metric-box">
                  <div className="box-label">Total Leads</div>
                  <div className="box-number">87</div>
                  <div className="box-subtext text-blue-600">34 Active Pipeline</div>
                </div>
                <div className="showcase-metric-box">
                  <div className="box-label">Active Leads</div>
                  <div className="box-number">34</div>
                  <div className="box-subtext text-emerald-600">14 In Negotiation</div>
                </div>
                <div className="showcase-metric-box">
                  <div className="box-label">Follow-ups Due</div>
                  <div className="box-number text-amber-600">5</div>
                  <div className="box-subtext text-amber-600">Scheduled for today</div>
                </div>
                <div className="showcase-metric-box">
                  <div className="box-label">Site Visits This Week</div>
                  <div className="box-number">18</div>
                  <div className="box-subtext text-emerald-600">6 Completed</div>
                </div>
              </div>

              {/* Pipeline Stages Visual */}
              <div className="showcase-pipeline-row">
                <div className="pipeline-header-title">Lead Pipeline Stages</div>
                <div className="pipeline-funnel-grid">
                  <div className="funnel-step">
                    <div className="funnel-name">New Inquiry</div>
                    <div className="funnel-count">32 leads</div>
                    <div className="funnel-bar bg-slate-300"></div>
                  </div>
                  <div className="funnel-step">
                    <div className="funnel-name">Contacted</div>
                    <div className="funnel-count">24 leads</div>
                    <div className="funnel-bar bg-blue-300"></div>
                  </div>
                  <div className="funnel-step">
                    <div className="funnel-name">Site Visit Scheduled</div>
                    <div className="funnel-count">18 leads</div>
                    <div className="funnel-bar bg-blue-500"></div>
                  </div>
                  <div className="funnel-step">
                    <div className="funnel-name">Negotiation / Token</div>
                    <div className="funnel-count">9 leads</div>
                    <div className="funnel-bar bg-amber-500"></div>
                  </div>
                  <div className="funnel-step">
                    <div className="funnel-name">Closed / Won</div>
                    <div className="funnel-count">4 deals</div>
                    <div className="funnel-bar bg-emerald-500"></div>
                  </div>
                </div>
              </div>

              {/* Detailed Tables Split */}
              <div className="showcase-two-column-view">
                {/* Left: Lead Roster */}
                <div className="showcase-column-card">
                  <div className="column-card-title">
                    <span>Recent Real Estate Leads</span>
                    <span className="sub-badge">Live Pipeline</span>
                  </div>
                  <table className="showcase-data-table">
                    <thead>
                      <tr>
                        <th>Client</th>
                        <th>Preferred Property</th>
                        <th>Budget</th>
                        <th>Stage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Siddharth Rao</strong><br /><small className="text-slate-400">siddharth@example.com</small></td>
                        <td>Skyline Penthouse (3 BHK)</td>
                        <td>₹2.2 Cr</td>
                        <td><span className="status-badge badge-negotiation">Negotiation</span></td>
                      </tr>
                      <tr>
                        <td><strong>Pooja Singhania</strong><br /><small className="text-slate-400">pooja.s@example.com</small></td>
                        <td>Metro Tech Office 502</td>
                        <td>₹1.15 Cr</td>
                        <td><span className="status-badge badge-visit">Site Visit</span></td>
                      </tr>
                      <tr>
                        <td><strong>Devendra Verma</strong><br /><small className="text-slate-400">dev.verma@example.com</small></td>
                        <td>Palm Ocean Villa #7</td>
                        <td>₹4.5 Cr</td>
                        <td><span className="status-badge badge-new">New Lead</span></td>
                      </tr>
                      <tr>
                        <td><strong>Meera Nair</strong><br /><small className="text-slate-400">meera@example.com</small></td>
                        <td>Skyline Luxury 2 BHK</td>
                        <td>₹95 L</td>
                        <td><span className="status-badge badge-contacted">Contacted</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Right: Upcoming Follow-ups & Activity */}
                <div className="showcase-column-card">
                  <div className="column-card-title">
                    <span>Upcoming Follow-ups &amp; Action Items</span>
                    <span className="sub-badge">Prioritized</span>
                  </div>
                  <div className="followup-timeline-list">
                    <div className="timeline-item">
                      <div className="timeline-time">10:00 AM</div>
                      <div className="timeline-content">
                        <strong>Discussion on Floor Plan &amp; Unit 14B</strong>
                        <p>Call Siddharth Rao to clarify customized parking options.</p>
                      </div>
                    </div>

                    <div className="timeline-item">
                      <div className="timeline-time">12:30 PM</div>
                      <div className="timeline-content">
                        <strong>Property Walkthrough Tour</strong>
                        <p>Site inspection at Metro Tech Horizon with Pooja Singhania.</p>
                      </div>
                    </div>

                    <div className="timeline-item">
                      <div className="timeline-time">03:00 PM</div>
                      <div className="timeline-content">
                        <strong>Send Updated Price Quotation</strong>
                        <p>Share payment schedule breakdown for Palm Ocean Villa.</p>
                      </div>
                    </div>

                    <div className="timeline-item">
                      <div className="timeline-time">05:30 PM</div>
                      <div className="timeline-content">
                        <strong>Bank Home Loan Coordination</strong>
                        <p>Verify document checklist for Meera Nair with partner bank.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA SECTION */}
      <section className="hously-section cta-banner-section" id="contact">
        <div className="section-container">
          <div className="cta-banner-box">
            <h2 className="cta-headline">Ready to Bring Your Real Estate Workflow Together?</h2>
            <p className="cta-subheading">
              Manage your properties, customers and daily activities from one organized workspace.
            </p>
            <div className="cta-action-buttons">
              <Link to="/register" className="btn-cta-primary">
                Get Started <ArrowRight className="w-5 h-5 ml-1 inline" />
              </Link>
              <Link to="/login" className="btn-cta-secondary">
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="hously-public-footer">
        <div className="footer-container">
          <div className="footer-columns-grid">
            {/* Brand Column */}
            <div className="footer-brand-col">
              <div className="footer-logo">
                <div className="brand-logo-icon">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <span className="footer-brand-title">Hously CRM</span>
              </div>
              <p className="footer-brand-desc">
                One workspace to manage properties, leads and customer relationships.
              </p>
            </div>

            {/* Product Column */}
            <div className="footer-links-col">
              <h4 className="footer-heading">Product</h4>
              <ul className="footer-nav-list">
                <li><a href="#properties-showcase">Property Management</a></li>
                <li><a href="#features">Lead Management</a></li>
                <li><a href="#features">Follow-ups</a></li>
                <li><a href="#features">Site Visits</a></li>
                <li><a href="#dashboard-showcase">Analytics</a></li>
              </ul>
            </div>

            {/* Quick Links Column */}
            <div className="footer-links-col">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-nav-list">
                <li><a href="#home">Home</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Account Column */}
            <div className="footer-links-col">
              <h4 className="footer-heading">Account</h4>
              <ul className="footer-nav-list">
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
                <li><Link to="/forgot-password">Forgot Password</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <div>
              © {currentYear} Hously CRM. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
