'use client';

export default function Home() {
  return (
    <>
      {/* ── NAV ── */}
      <nav className="nav">
        <span className="nav-logo">Swarup Kumar</span>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#career">Career</a></li>
          <li><a href="#patents">Patents</a></li>
          <li><a href="#datascience">Data Science</a></li>
          <li><a href="#blog">Blog</a></li>
          <li>
            <a
              href="https://drive.google.com/file/d/1PLACEHOLDER/view"
              className="nav-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </li>
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section className="hero" style={{ paddingBottom: '4rem' }}>
        <div>
          <div className="hero-tag fade-up">
            <span>🇮🇳</span> Bangalore, India
          </div>
          <h1 className="hero-title fade-up-2">
            Engineering <span>Leader.</span><br />
            Data Thinker.<br />
            Builder at Scale.
          </h1>
          <p className="hero-sub fade-up-3">
            20+ years transforming ideas into high-impact digital products — from automotive IoT and fintech platforms to digital dentistry. PMP | SAFe SPC | 4 Patents Filed.
          </p>
          <div className="hero-actions fade-up-3">
            <a
              href="https://drive.google.com/file/d/1PLACEHOLDER/view"
              className="btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              ↓ Download CV
            </a>
            <a href="#career" className="btn-outline">Explore My Journey</a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">20+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">4</span>
              <span className="stat-label">Patents Filed</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">500+</span>
              <span className="stat-label">Engineers Led</span>
            </div>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-frame">
            <div className="photo-placeholder">
              {/* Replace with: <img src="/headshot.jpg" alt="Swarup Kumar" /> */}
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="30" r="20" fill="#0057ff" opacity="0.2"/>
                <circle cx="40" cy="75" r="30" fill="#0057ff" opacity="0.1"/>
              </svg>
              <span style={{ color: 'var(--blue)', fontWeight: 600 }}>Add headshot.jpg to /public</span>
            </div>
          </div>
          <div className="photo-badge">🏆 SAFe SPC Certified</div>
          <div className="photo-badge-2">📍 Straumann Group</div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section">
        <p className="section-label">About Me</p>
        <div className="about-grid">
          <div className="about-body">
            <h2 className="section-title">Multidisciplinary leader with a passion for customer problems</h2>
            <p>
              I started my career as a Java developer in healthcare, built software toolchains for automotive, and scaled platforms for fintech. Today I lead digital transformation at Straumann Group — the world&apos;s leading dental implants company — overseeing 4 products on their AXS digital dentistry platform.
            </p>
            <p>
              My approach is always data-first. Whether it&apos;s predictive analytics with 95% accuracy for fuel injector failure detection, or building an enterprise data lake with real-time Tableau dashboards, I believe the best decisions are grounded in evidence.
            </p>
            <p>
              I mentor teams, establish new engineering functions from scratch, and enjoy scaling organisations — I built and managed a 500+ associate ODC division at Bosch Vietnam within two years.
            </p>

            <div className="certs">
              <span className="cert-pill">PMP (since 2010)</span>
              <span className="cert-pill">SAFe SPC (2023)</span>
              <span className="cert-pill">Post Grad — Data Science</span>
              <span className="cert-pill">General Management</span>
              <span className="cert-pill">IIM Lucknow — AI for Business</span>
            </div>
          </div>

          <div>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--text)' }}>
              Core Competencies
            </h3>
            <div className="skills-grid">
              {[
                { name: 'Digital Transformation', pct: 95 },
                { name: 'SAFe / Agile Delivery', pct: 90 },
                { name: 'Data Analytics & ML', pct: 85 },
                { name: 'Cloud & DevOps', pct: 80 },
                { name: 'Product Management', pct: 88 },
                { name: 'Engineering Leadership', pct: 95 },
              ].map((s) => (
                <div key={s.name} className="skill-row">
                  <span className="skill-name">{s.name}</span>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--blue)', fontWeight: 600, width: '36px', textAlign: 'right' }}>
                    {s.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CAREER TIMELINE ── */}
      <section id="career" style={{ background: 'var(--surface)', padding: '6rem 0' }}>
        <div className="section">
          <p className="section-label">Career Journey</p>
          <h2 className="section-title">20+ Years Across Industries</h2>
          <p className="section-sub">From Java developer to global engineering leader — a journey spanning healthcare, automotive, fintech, and digital dentistry.</p>

          <div className="timeline">
            {[
              {
                period: '2022 – Present',
                role: 'Head of Software Engineering (Digital Dentistry)',
                company: 'Straumann Group, Bangalore',
                points: [
                  'Leads 4 digital dentistry products (2 platforms, 2 applications) using SAFe',
                  'Architected 2-year digital roadmap (8 Program Increments) across EMEA/Americas',
                  'Drove 6% increase in customer satisfaction across 4 SW engineering projects',
                  'Maintains defect-free delivery index > 90% across team of 60+',
                ],
              },
              {
                period: '2019 – 2022',
                role: 'Director — Software Engineering & IoT Products',
                company: 'Bosch, Bangalore',
                points: [
                  'Steered SaaS telematics product for 7 global key accounts valued at US$ 50M',
                  'Filed 4 patents in predictive analytics (automotive, battery domains)',
                  'Led enterprise data lake design, ETL pipelines, and Tableau dashboards',
                  'Implemented predictive analytics with ~95% accuracy for fuel injector failure detection',
                ],
              },
              {
                period: '2016 – 2019',
                role: 'General Manager — ODC & Engineering Operations',
                company: 'Bosch Vietnam',
                points: [
                  'Established Bosch ODC SW division at Vietnam from ground up',
                  'Built second line of 4 Group Leaders and 12 Project Managers within 2 years',
                  'Managed overall team size of 500+ associates across multiple verticals',
                  'Expanded IP portfolio by 50% in 2017 (1 patent per working day milestone)',
                ],
              },
              {
                period: '2013 – 2016',
                role: 'Program Manager — FinTech Solutions',
                company: 'Banking & Payments Domain',
                points: [
                  'Oversaw merchant solutions and customer acquisition platforms for key accounts',
                  'Drove annual account revenues exceeding $10M with 99% client retention',
                  'Led compliance: GDPR, ISRA, threat modeling, DevOps compliance (SaMD)',
                ],
              },
              {
                period: '2003 – 2013',
                role: 'Software Engineer → Project Lead',
                company: 'Healthcare & Automotive Domains',
                points: [
                  'Started as Java developer in healthcare domain',
                  'Developed software toolchains for automotive domain',
                  'PMP certified Aug 2010 — led cross-functional programs',
                  'Founded Eclipse & Java Competency Center',
                ],
              },
            ].map((item) => (
              <div key={item.period} className="timeline-item">
                <p className="timeline-period">{item.period}</p>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-company">{item.company}</p>
                <ul className="timeline-points">
                  {item.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PATENTS ── */}
      <section id="patents" className="section">
        <p className="section-label">Intellectual Property</p>
        <h2 className="section-title">4 Patents Filed</h2>
        <p className="section-sub">Predictive analytics innovations in automotive and battery domains, filed at the Indian Patent Office (IPO).</p>

        <div className="cards-grid">
          {[
            {
              icon: '⚙️',
              title: 'Fuel Injector Failure Prediction',
              body: 'Predictive analytics for early failure warnings in fuel injector pumps using telematics data, achieving ~95% accuracy.',
              tag: 'Patent #202141049000 · IPO',
            },
            {
              icon: '🔋',
              title: 'Battery Domain Analytics',
              body: 'Predictive modeling for battery health and failure detection in electric and hybrid vehicle domains.',
              tag: 'Automotive Domain · IPO',
            },
            {
              icon: '📡',
              title: 'Telematics Intelligence',
              body: 'IoT telematics data processing pipeline for real-time fleet diagnostics and predictive maintenance.',
              tag: 'IoT / Telematics · IPO',
            },
            {
              icon: '📊',
              title: 'Quantitative Analytics Framework',
              body: 'Statistical framework for quantitative analysis and KPI tracking in lean portfolio management contexts.',
              tag: 'Analytics · IPO',
            },
          ].map((p) => (
            <div key={p.title} className="card">
              <div className="card-icon">{p.icon}</div>
              <h3 className="card-title">{p.title}</h3>
              <p className="card-body">{p.body}</p>
              <span className="card-tag">{p.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── DATA SCIENCE ── */}
      <section id="datascience" style={{ background: 'var(--surface)', padding: '6rem 0' }}>
        <div className="section">
          <p className="section-label">Data Science</p>
          <h2 className="section-title">Applied Analytics & ML</h2>
          <p className="section-sub">Real-world data science projects delivering measurable business outcomes.</p>

          <div className="cards-grid">
            {[
              {
                icon: '🏭',
                title: 'Predictive Maintenance — Automotive',
                body: 'Telematics-driven ML model for fuel injector failure prediction with 95% accuracy deployed across 7 global accounts.',
                tag: 'Machine Learning · IoT',
              },
              {
                icon: '🦷',
                title: 'Digital Dentistry Analytics',
                body: 'Real-time analytics pipeline for AXS platform tracking usage, compliance, and clinical outcomes across EMEA/Americas.',
                tag: 'Cloud Analytics · Healthcare',
              },
              {
                icon: '📈',
                title: 'Enterprise Data Lake & BI',
                body: 'Core contributor to enterprise data lake design, ETL pipelines, and Tableau dashboards for real-time executive analytics.',
                tag: 'Data Engineering · Tableau',
              },
              {
                icon: '🤖',
                title: 'AI for Business (IIM Lucknow)',
                body: 'Executive Program — applied AI strategy, ML for business decision making, and ROI quantification frameworks.',
                tag: 'AI Strategy · Executive Education',
              },
            ].map((p) => (
              <div key={p.title} className="card">
                <div className="card-icon">{p.icon}</div>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-body">{p.body}</p>
                <span className="card-tag">{p.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AWARDS ── */}
      <section id="awards" className="section">
        <p className="section-label">Recognition</p>
        <h2 className="section-title">Awards & Milestones</h2>
        <div className="awards-grid">
          {[
            { icon: '🏆', title: 'IP Expansion Milestone', org: '50% portfolio growth · 1 patent/working day (2017)' },
            { icon: '🌏', title: 'ODC Division Setup Award', org: 'Bosch Vietnam · 500+ team built in 2 years' },
            { icon: '⭐', title: '99% Client Retention', org: 'FinTech key accounts · $10M+ annual revenue' },
            { icon: '🎯', title: 'Defect-Free Delivery >90%', org: 'Straumann Group · 4 core platform projects' },
            { icon: '📈', title: '+6% Customer Satisfaction', org: 'Straumann Group · 4 SW engineering projects' },
            { icon: '🦾', title: 'SAFe SPC Certification', org: 'Scaled Agile · Dec 2023' },
          ].map((a) => (
            <div key={a.title} className="award-card">
              <span className="award-icon">{a.icon}</span>
              <div>
                <p className="award-title">{a.title}</p>
                <p className="award-org">{a.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BLOG PREVIEW ── */}
      <section id="blog" style={{ background: 'var(--surface)', padding: '6rem 0' }}>
        <div className="section">
          <p className="section-label">Thoughts & Insights</p>
          <h2 className="section-title">From the Blog</h2>
          <p className="section-sub">Perspectives on engineering leadership, data, and digital transformation.</p>
          <div className="cards-grid">
            {[
              { icon: '✍️', title: 'SAFe in Large Enterprises: What Works and What Doesn\'t', tag: 'Agile · Leadership' },
              { icon: '✍️', title: 'From IoT to Insights: Building a Telematics Data Lake', tag: 'Data Engineering' },
              { icon: '✍️', title: 'Scaling Engineering Teams Across Geographies', tag: 'People & Culture' },
            ].map((b) => (
              <div key={b.title} className="card">
                <div className="card-icon">{b.icon}</div>
                <h3 className="card-title">{b.title}</h3>
                <span className="card-tag">{b.tag}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a href="https://www.swarupkumar.com/blog" className="btn-outline" target="_blank" rel="noopener noreferrer">
              View All Posts →
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section style={{ padding: '6rem 0' }}>
        <div className="contact-section">
          <p className="section-label" style={{ color: 'rgba(255,255,255,0.6)' }}>Get In Touch</p>
          <h2>Let&apos;s Connect</h2>
          <p>
            Whether you&apos;re looking to discuss engineering leadership, data science, or digital transformation — I&apos;m always open to a good conversation.
          </p>
          <div className="contact-links">
            <a href="mailto:contactme@swarupkumar.com" className="contact-link">
              ✉️ contactme@swarupkumar.com
            </a>
            <a href="https://www.linkedin.com/in/swarupkumar/" className="contact-link" target="_blank" rel="noopener noreferrer">
              💼 LinkedIn
            </a>
            <a href="https://x.com/iamswarupkumar" className="contact-link" target="_blank" rel="noopener noreferrer">
              🐦 @iamswarupkumar
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <span>© {new Date().getFullYear()} Swarup Kumar. All rights reserved.</span>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/swarupkumar/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/iamswarupkumar" target="_blank" rel="noopener noreferrer">Twitter / X</a>
          <a href="mailto:contactme@swarupkumar.com">Email</a>
        </div>
      </footer>
    </>
  );
}
