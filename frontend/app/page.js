import Header from '../components/Header';
import Footer from '../components/Footer';
import Contact from '../components/Contact';

const FOUNDATIONS = [
  { icon: '💡', title: 'Innovation', desc: 'Turning ambitious ideas into purpose-built, sustainable companies.' },
  { icon: '🎯', title: 'Purpose', desc: 'Each venture aims to create meaningful solutions for real problems.' },
  { icon: '📈', title: 'Growth', desc: 'Setting up sustainable systems and strategies for long-term expansion.' },
  { icon: '🌍', title: 'Impact', desc: 'Creating value beyond profit, for customers and communities.' },
];

const SERVICES = [
  { icon: '🏗️', title: 'Venture Building', desc: 'Developing comprehensive strategies to turn ideas into sustainable companies.' },
  { icon: '🤝', title: 'Business Development', desc: 'Creating partnerships and growth opportunities that fuel expansion.' },
  { icon: '✨', title: 'Brand Development', desc: 'Building distinctive brands for long-term market presence.' },
  { icon: '🧭', title: 'Strategic Support', desc: 'Providing ongoing leadership, resources, and strategic direction to portfolio ventures.' },
];

const WHY_BUILD = [
  { icon: '🔒', title: 'Long-Term Commitment', desc: 'Companies designed to last, with strategies for sustained growth.' },
  { icon: '💪', title: 'Shared Strength', desc: 'Ventures access a collective ecosystem of expertise, resources, and support.' },
  { icon: '🏛️', title: 'Maintained Independence', desc: 'Each venture runs autonomously while benefiting from the network.' },
  { icon: '🔗', title: 'Unified Vision', desc: 'Diverse companies connect through a shared commitment to meaningful impact.' },
];

const OPP_AREAS = [
  'Healthcare Technology', 'Consumer Services', 'Digital Platforms',
  'Commerce', 'Education', 'Logistics', 'Future Ventures',
];

export default function Home() {
  return (
    <>
      <Header />

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <h1>Ambitious Ideas Built Into<br />Enduring Companies</h1>
          <p>INOCYTE identifies promising ideas, builds sustainable businesses, and provides ongoing strategic support. Each venture operates independently while drawing on our collective expertise and resources.</p>
          <div className="hero-buttons">
            <a href="#products" className="btn-primary">Discover Our Ventures</a>
            <a href="#about" className="btn-secondary">Learn More</a>
          </div>
        </div>
      </section>

      {/* FOUNDATIONS */}
      <section id="about">
        <div className="container">
          <div className="text-center">
            <p className="section-label">Foundations</p>
            <h2 className="section-title">We build the foundations for long-term success</h2>
            <p className="section-subtitle center">INOCYTE partners with teams to build sustainable business models and brands that stand the test of time.</p>
          </div>
          <div className="card-grid">
            {FOUNDATIONS.map(f => (
              <div className="card" key={f.title}>
                <div className="card-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS (replaces "New ventures coming soon") */}
      <section id="products" className="products-section">
        <div className="container">
          <div className="text-center">
            <p className="section-label">Ecosystem</p>
            <h2 className="section-title">Products</h2>
            <p className="section-subtitle center">Our portfolio ventures share resources, strategic guidance, and a commitment to long-term value. Each venture maintains its own brand, market position, and leadership.</p>
          </div>
          <a href="https://pharmacy.inocyte.com" target="_blank" rel="noopener noreferrer" className="product-card" style={{ textDecoration: 'none', color: 'inherit' }}>
            <img src="/nirogi-icon.png" alt="Nirogi" />
            <div>
              <h3>Nirogi</h3>
              <p>Nirogi is a Nepal-focused pharmacy management system that streamlines stock, sales, inventory tracking, attendance, digital prescriptions, and credit account management — making daily operations simpler and more organized.</p>
            </div>
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="ventures">
        <div className="container">
          <div className="text-center">
            <p className="section-label">What INOCYTE Does</p>
            <h2 className="section-title">End-to-end venture building</h2>
            <p className="section-subtitle center">Four core disciplines that take ventures from idea to independent, thriving company.</p>
          </div>
          <div className="card-grid">
            {SERVICES.map(s => (
              <div className="card" key={s.title}>
                <div className="card-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section id="vision">
        <div className="container text-center">
          <p className="section-label">Vision</p>
          <h2 className="section-title">A platform for venture building</h2>
          <p className="section-subtitle center">INOCYTE aims to build a community of independent ventures that create lasting value across industries. We are a trusted platform for venture building — connecting ideas with expertise, resources, and the support needed to scale.</p>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="philosophy">
        <div className="container">
          <p className="section-label">Philosophy</p>
          <blockquote>We don&apos;t just launch businesses.<br />We build enduring companies.</blockquote>
          <p className="subtext">Every idea begins with one question: does it solve a meaningful problem and create lasting value? If so, we commit to building it — with strategy, people, resources, and vision.</p>
        </div>
      </section>

      {/* OPPORTUNITY AREAS */}
      <section>
        <div className="container text-center">
          <p className="section-label">Opportunity Areas</p>
          <h2 className="section-title">Where we see potential</h2>
          <p className="section-subtitle center">These represent potential areas for future exploration, not existing businesses.</p>
          <div className="opp-grid">
            {OPP_AREAS.map(a => <span className="opp-tag" key={a}>{a}</span>)}
          </div>
        </div>
      </section>

      {/* WHY BUILD WITH INOCYTE */}
      <section>
        <div className="container">
          <div className="text-center">
            <p className="section-label">Why INOCYTE</p>
            <h2 className="section-title">Why Build With INOCYTE</h2>
          </div>
          <div className="card-grid">
            {WHY_BUILD.map(w => (
              <div className="card" key={w.title}>
                <div className="card-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="text-center">
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Contact Us</h2>
            <p className="section-subtitle center">We&apos;d love to discuss your ideas and explore opportunities together.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="icon">✉</div>
                <div>
                  <p><strong>Email</strong></p>
                  <a href="mailto:contact@inocyte.com">contact@inocyte.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon">📞</div>
                <div>
                  <p><strong>Phone</strong></p>
                  <a href="tel:+9779744401857">+977 9744401857</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon">🔗</div>
                <div>
                  <p><strong>LinkedIn</strong></p>
                  <a href="https://www.linkedin.com/company/inocyte-tech" target="_blank" rel="noopener noreferrer">linkedin.com/company/inocyte-tech</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="icon">📍</div>
                <div>
                  <p><strong>Location</strong></p>
                  <p>Kathmandu, Nepal</p>
                </div>
              </div>
              <div className="contact-buttons">
                <a href="mailto:contact@inocyte.com" className="btn-primary">Contact Us</a>
                <a href="mailto:contact@inocyte.com?subject=Partnership Inquiry" className="btn-secondary">Partner With Us</a>
              </div>
            </div>
            <Contact />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
