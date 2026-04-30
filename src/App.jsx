import React, { useState, useEffect, useRef } from 'react'
import Navbar from './components/Navbar'

function FadeInSection(props) {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(domRef.current);
        }
      });
    });

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => {
      if (domRef.current) observer.disconnect();
    };
  }, []);

  return (
    <div
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
      ref={domRef}
    >
      {props.children}
    </div>
  );
}

const schools = [
  "Accra Academy", "Achimota School", "Prempeh College",
  "Wesley Girls' High", "Mfantsipim School", "Holy Child School",
  "Opoku Ware School", "St. Augustine's College", "Legon SHS", "Ola Girls SHS"
];

const faqData = [
  {
    q: "Does it work without internet?",
    a: "Yes! Acadex is designed to work offline. You can record attendance and grades without internet, and the system will sync to the cloud once you're connected."
  },
  {
    q: "How secure is our school data?",
    a: "We use industry-standard AES-256 encryption to protect your data. Your information is backed up daily across multiple secure servers in Ghana and internationally."
  },
  {
    q: "Can we migrate from our current system?",
    a: "Absolutely. Our team provides free data migration services to help you move your records from paper or other software into Acadex with zero downtime."
  },
  {
    q: "How long does setup take?",
    a: "Most schools are fully set up within 48 hours. Our onboarding team will guide you through every step, from importing student data to training your staff."
  },
  {
    q: "How do we get started?",
    a: "Reach out through our contact form or call us directly. Our team will schedule a walkthrough, handle the full platform setup for your school, and train your staff so you can be fully operational within days."
  },
];

const testimonials = [
  {
    quote: "Fee tracking used to be a nightmare. Parents would claim they paid and we had no proof. With Acadex, every payment is recorded instantly and parents get a receipt by SMS. No more disputes.",
    name: "Bright Future Academy",
    role: "Headmistress, Kumasi"
  },
  {
    quote: "We used to spend three weeks preparing report cards at the end of term. Now it takes one afternoon. The system pulls all the scores together and formats everything perfectly. Our teachers love it.",
    name: "New Horizon Primary",
    role: "Head Teacher, Accra"
  },
  {
    quote: "Parents used to come to school just to ask about their child's attendance or fees. Now they check everything on their phone. It has saved us so much time and parents feel more connected to the school.",
    name: "Grace International School",
    role: "Administrator, Takoradi"
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? 'open' : ''}`} onClick={() => setOpen(v => !v)}>
      <div className="faq-question">
        <h4>{q}</h4>
        <span className="material-icons-round faq-icon">{open ? 'expand_less' : 'expand_more'}</span>
      </div>
      {open && <p className="faq-answer">{a}</p>}
    </div>
  );
}

function LegalModal({ title, onClose, children }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            <span className="material-icons-round">close</span>
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');
  const [formData, setFormData] = useState({ name: '', school: '', phone: '', region: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [modal, setModal] = useState(null); // 'privacy' | 'terms' | 'cookie' | 'success' | null

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(false);
    try {
      const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ name: '', school: '', phone: '', region: '', message: '' });
        setModal('success');
      } else {
        setFormError(true);
      }
    } catch {
      setFormError(true);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className={`app-container theme-${theme}`} style={{ overflowX: 'hidden' }}>
      <Navbar theme={theme} onThemeToggle={toggleTheme} />

      <main>
        {/* ─── HERO ─── */}
        <section id="hero" className={`hero-container ${heroLoaded ? 'hero-loaded' : ''}`}>
          {/* Background Grid & Glow limited to Hero */}
          <div className="bg-grid" />
          <div className="hero-glow" />
          {/* Left Side */}
          <div className="hero-left">
            <div className="badge hero-anim" style={{ animationDelay: '0.1s' }}>
              <span className="badge-dot">●</span>
              BUILT FOR GHANAIAN SCHOOLS
            </div>
            <h1 className="hero-headline hero-anim" style={{ animationDelay: '0.25s' }}>
              School <br />Management <br />Built for <span>Ghana</span>
            </h1>
            <p className="hero-subheadline hero-anim" style={{ animationDelay: '0.4s' }}>
              From attendance to report cards, fees to parent communication — everything your school needs in one simple platform.
            </p>

            <div className="hero-btns hero-anim" style={{ animationDelay: '0.55s' }}>
              <button className="btn-hero-primary">Get Started</button>
              <button className="btn-hero-ghost">
                <span className="material-icons-round">radio_button_checked</span>
                See How It Works
              </button>
            </div>

            <div className="feature-tags hero-anim" style={{ animationDelay: '0.7s' }}>
              <div className="feature-tag">
                <span className="material-icons-round">support_agent</span>
                Guided Setup Included
              </div>
              <div className="feature-tag">
                <span className="material-icons-round">cloud_done</span>
                Cloud-Based Platform
              </div>
              <div className="feature-tag">
                <span className="material-icons-round">school</span>
                Staff Training Provided
              </div>
            </div>
          </div>

          {/* Right Side — Dashboard Mockup */}
          <div className="hero-right hero-anim" style={{ animationDelay: '0.5s' }}>
            <div className="browser-mockup">
              <div className="browser-header">
                <div className="dot red" />
                <div className="dot yellow" />
                <div className="dot green" />
                <div className="browser-address">app.Acadex.com/dashboard</div>
              </div>
              <div className="browser-content">
                <img
                  src="/dashboard-mockup.png"
                  alt="Acadex Dashboard Preview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─── MARQUEE ─── */}
        <section className="marquee-section">
          <span className="marquee-label">Trusted by Schools Across Ghana</span>
          <div className="marquee-container">
            <div className="marquee-content">
              {[...schools, ...schools].map((school, i) => (
                <div key={i} className="school-pill">
                  <span className="material-icons-round">corporate_fare</span>
                  {school}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── THE DIFFERENCE ─── */}
        <FadeInSection>
          <section className="section-container diff-section">
            <div className="section-header">
              <span className="section-label">THE DIFFERENCE</span>
              <h2 className="section-title">Why schools switch to Acadex</h2>
            </div>
            <div className="diff-grid">
              {/* Old Way */}
              <div className="diff-card old">
                <div className="diff-card-header">
                  <span className="diff-icon bad"><span className="material-icons-round">cancel</span></span>
                  <h3>The Old Way</h3>
                </div>
                <ul>
                  {[
                    "Paper registers get lost or damaged",
                    "Fees go untracked and defaulters pile up",
                    "Report cards take weeks to prepare",
                    "Parents are never informed about their child",
                  ].map(item => (
                    <li key={item} className="diff-item bad">
                      <span className="material-icons-round">close</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Acadex Way */}
              <div className="diff-card new">
                <div className="diff-card-header">
                  <span className="diff-icon good"><span className="material-icons-round">check_circle</span></span>
                  <h3>The Acadex Way</h3>
                </div>
                <ul>
                  {[
                    "Digital records, always safe and searchable",
                    "Fees tracked in real-time, SMS reminders sent",
                    "Report cards generated in seconds for all students",
                    "Parents get instant updates via SMS and portal",
                  ].map(item => (
                    <li key={item} className="diff-item good">
                      <span className="material-icons-round">check</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* ─── FEATURES ─── */}
        <FadeInSection>
          <section id="features" className="features-section">
            <div className="section-container">
              <div className="section-header">
                <span className="section-label">WHAT YOU GET</span>
                <h2 className="section-title">Everything your school needs</h2>
                <p className="section-subtitle">One platform that handles every aspect of school administration — so you can focus on education.</p>
              </div>

              <div className="features-grid">
                {[
                  { icon: 'person', color: '#6366f1', bg: 'rgba(99,102,241,0.1)', title: 'Student Records', desc: 'Register students, manage classes, and handle year-end promotions automatically. Keep every record organised and instantly searchable.' },
                  { icon: 'receipt_long', color: '#a855f7', bg: 'rgba(168,85,247,0.1)', title: 'Fee Management', desc: 'Collect fees, track defaulters, and send SMS reminders in one click. Get a real-time view of your school\'s financial health.' },
                  { icon: 'check_circle', color: '#10b981', bg: 'rgba(16,185,129,0.1)', title: 'Attendance', desc: 'Mark attendance in under three minutes. View term trends instantly and identify patterns before they become problems.' },
                  { icon: 'article', color: '#0ea5e9', bg: 'rgba(14,165,233,0.1)', title: 'Report Cards', desc: 'Generate formatted report cards for every student in seconds. Customise templates to match your school\'s branding.' },
                  { icon: 'people', color: '#14b8a6', bg: 'rgba(20,184,166,0.1)', title: 'Parent Portal', desc: "Parents check fees, attendance, and results from any phone. No app required — works on any browser, any device." },
                  { icon: 'support_agent', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', title: 'Guided Onboarding', desc: 'Our team sets up the platform for your school and trains your staff. You get full hands-on support from day one until you are fully operational.' },
                ].map(({ icon, color, bg, title, desc }) => (
                  <div key={title} className="feature-card">
                    <div className="feature-icon" style={{ color, background: bg }}>
                      <span className="material-icons-round">{icon}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* ─── HOW IT WORKS ─── */}
        <FadeInSection>
          <section id="how-it-works" className="section-container how-section">
            <div className="section-header">
              <span className="section-label">HOW IT WORKS</span>
              <h2 className="section-title">Up and running in three steps</h2>
              <p className="section-subtitle">No complicated setup. No IT team required. Just sign up and start managing your school.</p>
            </div>

            <div className="steps-container">
              <div className="steps-grid">
                {[
                  { num: '1', icon: 'settings', color: '#8b5cf6', title: 'Set Up Your School', desc: 'Register your school, add classes, teachers, and configure your fee structure. Takes less than 30 minutes to get fully set up.' },
                  { num: '2', icon: 'event_available', color: '#10b981', title: 'Run Daily Operations', desc: 'Mark attendance, collect fees, and enter scores every day. Everything is recorded instantly and accessible from anywhere.' },
                  { num: '3', icon: 'bar_chart', color: '#0ea5e9', title: 'Stay Informed', desc: 'Reports are auto-generated, parents receive SMS updates, and you have full visibility into every aspect of your school.' },
                ].map(({ num, icon, color, title, desc }) => (
                  <div key={num} className="step-item">
                    <div className="step-icon-wrapper" style={{ borderColor: `${color}40`, background: `${color}10` }}>
                      <span className="material-icons-round step-icon" style={{ color }}>{icon}</span>
                      <div className="step-badge" style={{ backgroundColor: color }}>{num}</div>
                    </div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* ─── CTA BANNER ─── */}
        <section className="cta-section">
          <div className="cta-inner">
            <h2>Ready to bring Acadex to your school?</h2>
            <p>Book a consultation and our team will walk you through the platform and handle the full setup for you.</p>
            <button className="btn-cta-white" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Get in Touch
            </button>
          </div>
        </section>

        {/* ─── TESTIMONIALS ─── */}
        <FadeInSection>
          <section className="section-container testimonials-section">
            <div className="section-header">
              <span className="section-label">TESTIMONIALS</span>
              <h2 className="section-title">Schools that made the switch</h2>
              <p className="section-subtitle">Hear from headmasters and administrators who transformed their school operations.</p>
            </div>

            <div className="testimonials-grid">
              {testimonials.map(({ quote, name, role }) => (
                <div key={name} className="testimonial-card">
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-icons-round">star</span>
                    ))}
                  </div>
                  <p className="testimonial-text">"{quote}"</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">
                      <span className="material-icons-round">person_outline</span>
                    </div>
                    <div>
                      <div className="testimonial-name">{name}</div>
                      <div className="testimonial-role">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        {/* ─── FAQ ─── */}
        <FadeInSection>
          <section id="faq" className="section-container faq-section-wrapper">
            <div className="section-header">
              <span className="section-label">FAQ</span>
              <h2 className="section-title">Frequently asked questions</h2>
              <p className="section-subtitle">Everything you need to know about Acadex.</p>
            </div>
            <div className="faq-section">
              {faqData.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
            </div>
          </section>
        </FadeInSection>

        {/* ─── CONTACT ─── */}
        <FadeInSection>
          <section id="contact" className="section-container contact-section">
            <div className="section-header">
              <span className="section-label">CONTACT</span>
              <h2 className="section-title">Get in touch</h2>
              <p className="section-subtitle">Reach out to learn how Acadex can work for your school. We'll get back to you within 24 hours.</p>
            </div>

            <div className="contact-grid">
              {/* Form */}
              <div className="contact-form-card">
                {false ? null : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label>FULL NAME *</label>
                        <input
                          type="text"
                          placeholder="Kwame Mensah"
                          value={formData.name}
                          onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>SCHOOL NAME *</label>
                        <input
                          type="text"
                          placeholder="Bright Future Academy"
                          value={formData.school}
                          onChange={e => setFormData(f => ({ ...f, school: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>PHONE NUMBER *</label>
                        <input
                          type="tel"
                          placeholder="+233542818334"
                          value={formData.phone}
                          onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>REGION *</label>
                        <select
                          value={formData.region}
                          onChange={e => setFormData(f => ({ ...f, region: e.target.value }))}
                          required
                        >
                          <option value="">Select region</option>
                          {['Greater Accra', 'Ashanti', 'Western', 'Central', 'Eastern', 'Northern', 'Volta', 'Brong-Ahafo'].map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>MESSAGE</label>
                      <textarea
                        placeholder="Tell us about your school and what you need..."
                        rows="4"
                        maxLength={500}
                        value={formData.message || ''}
                        onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                      ></textarea>
                      <div className="char-count">{(formData.message || '').length}/500</div>
                    </div>

                    <button type="submit" className="btn-contact-submit" disabled={formLoading}>
                      {formLoading
                        ? <><span className="material-icons-round" style={{ animation: 'spin 1s linear infinite' }}>sync</span> Sending...</>
                        : <><span className="material-icons-round">send</span> Send Message</>
                      }
                    </button>
                    {formError && (
                      <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.75rem', textAlign: 'center' }}>
                        Something went wrong. Please try again or email us directly.
                      </p>
                    )}
                  </form>
                )}
              </div>

              {/* Contact Info Cards */}
              <div className="contact-info-cards">
                <div className="contact-info-card">
                  <div className="contact-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
                    <span className="material-icons-round">phone</span>
                  </div>
                  <div className="contact-info-content">
                    <h4>PHONE</h4>
                    <div className="contact-value">+233542818334</div>
                    <div className="contact-sub">Mon–Fri, 8am–5pm GMT</div>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-icon" style={{ background: 'rgba(37, 211, 102, 0.1)', color: '#25d366' }}>
                    <span className="ri-whatsapp-line" style={{ fontSize: '1.35rem' }} />
                  </div>
                  <div className="contact-info-content">
                    <h4>WHATSAPP</h4>
                    <div className="contact-value">+233542818334</div>
                    <div className="contact-sub">Quick support via chat</div>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-icon" style={{ background: 'rgba(14, 165, 233, 0.1)', color: '#0ea5e9' }}>
                    <span className="material-icons-round">email</span>
                  </div>
                  <div className="contact-info-content">
                    <h4>EMAIL</h4>
                    <div className="contact-value">revanta2026@gmail.com</div>
                    <div className="contact-sub">We reply within 24 hours</div>
                  </div>
                </div>

                <div className="contact-info-card highlight-card">
                  <div className="highlight-header">
                    <span className="material-icons-round">support_agent</span>
                    <h4>Guided Setup &amp; Training</h4>
                  </div>
                  <p>Our team will set up the platform for your school and train your staff — no technical knowledge required.</p>
                </div>
              </div>
            </div>
          </section>
        </FadeInSection>
      </main>

      {/* ─── FOOTER ─── */}
      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              Acade<span>x</span>
            </div>
            <p>School management built for primary and junior high schools across Ghana. Simple, reliable, and works offline.</p>

          </div>

          <div className="footer-links">
            <h4>PRODUCT</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>SUPPORT</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#contact">Book a Demo</a></li>
            </ul>
          </div>

          <div className="footer-links footer-contact">
            <h4>CONTACT</h4>
            <ul>
              <li>
                <span className="material-icons-round">location_on</span>
                Accra, Ghana
              </li>
              <li>
                <span className="material-icons-round">phone</span>
                +233542818334
              </li>
              <li>
                <span className="material-icons-round">email</span>
                revanta2026@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Acadex. All rights reserved.</p>
          <div className="footer-bottom-links">
            <button className="footer-legal-btn" onClick={() => setModal('privacy')}>Privacy Policy</button>
            <button className="footer-legal-btn" onClick={() => setModal('terms')}>Terms of Service</button>
            <button className="footer-legal-btn" onClick={() => setModal('cookie')}>Cookie Policy</button>
          </div>
        </div>
      </footer>

      {/* ─── MODALS ─── */}
      {/* ─── SUCCESS MODAL ─── */}
      {modal === 'success' && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-box success-modal" onClick={e => e.stopPropagation()}>
            <div className="success-modal-body">
              <div className="success-icon-wrap">
                <span className="material-icons-round">check_circle</span>
              </div>
              <h3>Message Sent</h3>
              <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              <button className="btn-success-close" onClick={() => setModal(null)}>Done</button>
            </div>
          </div>
        </div>
      )}

      {modal === 'privacy' && (
        <LegalModal title="Privacy Policy" onClose={() => setModal(null)}>
          <p><strong>Last updated:</strong> April 2026</p>
          <p>Acadex (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy explains how we collect, use, and safeguard information when you use our school management platform.</p>
          <h4>Information We Collect</h4>
          <p>We collect information you provide directly, such as school name, administrator details, student records, and payment information necessary to operate the platform.</p>
          <h4>How We Use Your Information</h4>
          <p>We use your data solely to provide and improve the Acadex platform — including attendance tracking, fee management, report card generation, and parent communications.</p>
          <h4>Data Security</h4>
          <p>All data is encrypted using AES-256 encryption and stored on secure servers. We never sell your data to third parties.</p>
          <h4>Contact</h4>
          <p>For privacy concerns, contact us at <a href="mailto:revanta2026@gmail.com">revanta2026@gmail.com</a>.</p>
        </LegalModal>
      )}

      {modal === 'terms' && (
        <LegalModal title="Terms of Service" onClose={() => setModal(null)}>
          <p><strong>Last updated:</strong> April 2026</p>
          <p>By using Acadex, you agree to these Terms of Service. Please read them carefully before using our platform.</p>
          <h4>Use of Service</h4>
          <p>Acadex is provided for school administration purposes only. You agree not to misuse the platform, attempt unauthorized access, or use it for any unlawful purpose.</p>
          <h4>Account Responsibility</h4>
          <p>You are responsible for maintaining the confidentiality of your account credentials and all activities that occur under your account.</p>
          <h4>Free Trial</h4>
          <p>We offer a 14-day free trial with full feature access. No payment is required during the trial period.</p>
          <h4>Termination</h4>
          <p>We reserve the right to suspend or terminate accounts that violate these terms without prior notice.</p>
          <h4>Contact</h4>
          <p>Questions? Reach us at <a href="mailto:revanta2026@gmail.com">revanta2026@gmail.com</a>.</p>
        </LegalModal>
      )}

      {modal === 'cookie' && (
        <LegalModal title="Cookie Policy" onClose={() => setModal(null)}>
          <p><strong>Last updated:</strong> April 2026</p>
          <p>Acadex uses cookies and similar tracking technologies to enhance your experience on our platform.</p>
          <h4>What Are Cookies</h4>
          <p>Cookies are small text files stored on your device when you visit our site. They help us remember your preferences and understand how you use Acadex.</p>
          <h4>Types of Cookies We Use</h4>
          <p><strong>Essential cookies</strong> — required for the platform to function correctly, such as keeping you logged in.</p>
          <p><strong>Analytics cookies</strong> — help us understand usage patterns so we can improve Acadex.</p>
          <h4>Managing Cookies</h4>
          <p>You can control cookies through your browser settings. Disabling essential cookies may affect platform functionality.</p>
          <h4>Contact</h4>
          <p>Cookie questions? Email us at <a href="mailto:revanta2026@gmail.com">revanta2026@gmail.com</a>.</p>
        </LegalModal>
      )}
    </div>
  )
}

export default App
