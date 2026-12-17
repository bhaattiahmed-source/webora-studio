
const services = [
  { icon: "⌘", title: "Website Design", desc: "Modern, responsive and beautiful websites for your brand." },
  { icon: "🛒", title: "E-Commerce Websites", desc: "Powerful online stores designed to grow your business." },
  { icon: "▶", title: "Landing Pages", desc: "High-converting landing pages that turn visitors into customers." },
  { icon: "✦", title: "Website Redesign", desc: "Transform your old website into a modern digital experience." },
  { icon: "▣", title: "Business Websites", desc: "Professional websites that build trust and grow your brand." },
];

const projects = [
  { name: "Gaming Website", type: "Gaming • Concept Design", style: "gaming", headline: "NEXT LEVEL GAMING", sub: "Enter a new world of digital experience." },
  { name: "E-Commerce Store", type: "E-Commerce • Concept Design", style: "shop", headline: "STEP UP YOUR STYLE", sub: "Discover your next favourite collection." },
  { name: "Business Website", type: "Corporate • Concept Design", style: "business", headline: "GROW YOUR BUSINESS", sub: "Build your digital future." },
];

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">W</span>
          <span>Webora <b>Studio</b></span>
        </a>
        <nav>
          <a href="#home" className="active">Home</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Get a Quote ↗</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow"><i /> PREMIUM DIGITAL AGENCY</span>
          <h1>Webora <span>Studio</span></h1>
          <h2>Turn Your Ideas Into Reality.</h2>
          <p>We design, develop and build powerful digital experiences with modern websites, creative designs and innovative solutions.</p>
          <div className="hero-actions">
            <a href="#contact" className="primary-btn">Start a Project ↗</a>
            <a href="#portfolio" className="secondary-btn"><span>▶</span> Explore Our Work</a>
          </div>
          <div className="hero-stats">
            <div><strong>01</strong><small>Creative Design</small></div>
            <div><strong>02</strong><small>Modern Development</small></div>
            <div><strong>03</strong><small>Responsive Experience</small></div>
          </div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="glow-ball">W</div>
          <div className="floating-card card-top">✦ Creative Ideas</div>
          <div className="floating-card card-bottom">⌘ Digital Excellence</div>
          <div className="hero-caption">DREAM BIG.<br/><span>BUILD BETTER.</span></div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading">
          <span className="section-label">WHAT WE DO</span>
          <h2>Our <span>Services</span></h2>
          <p>Everything your business needs to stand out in the digital world.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="#contact">Let's Talk <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio section" id="portfolio">
        <div className="portfolio-heading">
          <div className="section-heading left">
            <span className="section-label">OUR CREATIVE WORK</span>
            <h2>Featured <span>Projects</span></h2>
            <p>Explore our website concepts and design direction.</p>
          </div>
          <a href="#contact" className="outline-btn">Start Your Project ↗</a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className={`project-art ${project.style}`}>
                <div className="project-top">WEBORA <span>STUDIO</span></div>
                <div className="project-copy">
                  <small>CREATIVE DIGITAL CONCEPT</small>
                  <h3>{project.headline}</h3>
                  <p>{project.sub}</p>
                  <span className="mini-btn">EXPLORE ↗</span>
                </div>
                <div className="project-orb" />
              </div>
              <div className="project-info">
                <div><h3>{project.name}</h3><p>{project.type}</p></div>
                <span>↗</span>
              </div>
            </article>
          ))}
        </div>
        <p className="demo-note">* These are concept projects created to showcase our design capabilities.</p>
      </section>

      <section className="about section" id="about">
        <div className="about-visual">
          <div className="about-glow">W</div>
          <div className="about-orbit" />
          <div className="about-tag">IDEAS INTO DIGITAL REALITY</div>
        </div>
        <div className="about-copy">
          <span className="section-label">ABOUT WEBORA STUDIO</span>
          <h2>Your Vision.<br/><span>Our Creativity.</span></h2>
          <p>Webora Studio is a creative web design studio focused on building beautiful, modern and user-friendly websites. We help businesses establish a strong digital presence with thoughtful design and quality development.</p>
          <div className="about-points">
            <div><span>✦</span> Modern & Creative Design</div>
            <div><span>✦</span> Responsive Across All Devices</div>
            <div><span>✦</span> Focused on Your Business Goals</div>
          </div>
          <a href="#contact" className="primary-btn">Let's Work Together ↗</a>
        </div>
      </section>

      <section className="promise section">
        <div className="section-heading">
          <span className="section-label">THE WEBORA EXPERIENCE</span>
          <h2>Why Choose <span>Us?</span></h2>
          <p>A thoughtful approach to every website we create.</p>
        </div>
        <div className="promise-grid">
          <div><b>01</b><h3>Creative Approach</h3><p>Distinctive designs shaped around your brand and vision.</p></div>
          <div><b>02</b><h3>Modern Technology</h3><p>Clean, modern development for a smooth user experience.</p></div>
          <div><b>03</b><h3>Responsive Design</h3><p>A consistent experience on mobile, tablet and desktop.</p></div>
        </div>
      </section>

      <section className="contact-banner" id="contact">
        <div><span className="section-label">HAVE A PROJECT IN MIND?</span><h2>Ready to Build Something <span>Amazing?</span></h2><p>Let's turn your ideas into a powerful digital experience.</p></div>
        <div className="contact-actions">
          <a className="primary-btn" href="https://wa.me/923233106848" target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
          <a className="outline-btn" href="mailto:devlooper700@gmail.com">Email Us ↗</a>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="brand"><span className="brand-mark">W</span><span>Webora <b>Studio</b></span></a>
        <p>Creating digital experiences that make an impact.</p>
        <div className="footer-links"><a href="#home">Home</a><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <div className="footer-bottom"><span>© 2026 Webora Studio. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
