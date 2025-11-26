import './HomePage.css';
import hero1 from "../Images/hero1.jpg";
import services1 from "../Images/services1.jpg";
import services2 from "../Images/services2.jpg";
import services3 from "../Images/services3.jpg";
import services4 from "../Images/services4.jpg";

import { useEffect, useState } from "react";

/* ---------------- COUNT UP COMPONENT ---------------- */
function CountUp({ end, duration = 2000 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setValue(end);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return value;
}

export default function HomePage() {
  return (
    <div className="homepage">

      {/* ---------------- HERO SECTION ---------------- */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${hero1})` }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Your One Stop Solution </h1>
          <h1>for all Business Needs</h1>
          <div className="hero-p">
            <p> Empowering Businesses through Comprehensive Solutions From Fund Management to </p>
            <p>Legal Compliance, We've Got You Covered at Aarambh Advisor Services LLP</p>
          </div>
          <button className="hero-button">Schedule a call</button>
        </div>
      </section>

      {/* ---------------- STATS (WITH ANIMATION) ---------------- */}
      <section className="stats-section">
        <div className="stats-grid">

          <div className="stat-item">
            <h2><CountUp end={25} />+</h2>
            <p>Clients</p>
          </div>

          <div className="stat-item">
            <h2><CountUp end={10} /> Lakh</h2>
            <p>Fund's</p>
          </div>

          <div className="stat-item">
            <h2>$<CountUp end={2.5} />B+</h2>
            <p>Assets Under Management</p>
          </div>

          <div className="stat-item">
            <h2><CountUp end={40} />+</h2>
            <p>Countries</p>
          </div>

        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="services-section">
        <h2 className="section-title">Strengthening Atmanirbhar Bharat</h2>
        <h2 className="section-title">With Local Enterprise</h2>

        <p className="section-subtitle">
          The "Atmanirbhar Bharat" (Self-Reliant India) Initiative champions local manufacturing, job creation, and economic resilience. Arambh Services LLP is a proud contributor to this national vision by empowering Indian startups and MSMEs.
        </p>

        <div className="services-grid">

  <div className="service-card">
    <div className="image-wrapper">
      <img src={services1} className="service-img" alt="" />
      <div className="img-overlay"></div>
    </div>
    <div className="service-content">
      <span className="service-icon">📈</span>
      <h3>Boost Local Production</h3>
      <p>
        Supporting businesses to establish and scale operations,
        contributing to indigenous capabilities.
      </p>
    </div>
  </div>

  <div className="service-card">
    <div className="image-wrapper">
      <img src={services2} className="service-img" alt="" />
      <div className="img-overlay"></div>
    </div>
    <div className="service-content">
      <span className="service-icon">👥</span>
      <h3>Foster Employment</h3>
      <p>
        Strategic consulting tailored for MSMEs, helping you make
        informed decisions.
      </p>
    </div>
  </div>

  <div className="service-card">
    <div className="image-wrapper gradient-style">
      <img src={services3} className="service-img" alt="" />
      <div className="img-overlay"></div>
    </div>
    <div className="service-content">
      <span className="service-icon">🌐</span>
      <h3>Drive Innovation</h3>
      <p>
        Energy sector investments and reliable IT support.
      </p>
    </div>
  </div>

  <div className="service-card">
    <div className="image-wrapper">
      <img src={services4} className="service-img" alt="" />
      <div className="img-overlay"></div>
    </div>
    <div className="service-content">
      <span className="service-icon">🏅</span>
      <h3>Catalyze Economic Growth</h3>
      <p>
        Fast, reliable assistance to resolve business challenges.
      </p>
    </div>
  </div>

</div>


      </section>

      {/* ---------------- ABOUT SECTION ---------------- */}
      <section className="about-section">
        <div className="about-left">
          <h2>About Arambh</h2>

          <p>
            Arambh Services is working to strengthen government programs and local
            enterprises by providing finance, consultancy, IT, and compliance solutions.
          </p>

          <p>
            We help MSMEs and startups bridge resource gaps and achieve sustainable
            growth through digital, financial, and operational support.
          </p>
        </div>

        <div className="about-right">
          <img src="/about.jpg" alt="about" />
        </div>
      </section>

      {/* ---------------- VISION + MISSION ---------------- */}
      <section className="vm-section">
        <div className="vm-box">
          <img src="/vision.png" alt="vision" className="vm-icon" />
          <h3>Our Vision</h3>
          <p>To empower Indian businesses and make India self-reliant.</p>
        </div>

        <div className="vm-box">
          <img src="/mission.png" alt="mission" className="vm-icon" />
          <h3>Our Mission</h3>
          <p>To provide accessible business solutions across India.</p>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <div className="footer-col">
          <img src="/logo.png" className="footer-logo" alt="" />
          <p>Empowering local enterprise for a better tomorrow.</p>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <p>About</p>
          <p>Services</p>
          <p>Careers</p>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <p>Help Center</p>
          <p>Contact</p>
        </div>
      </footer>
    </div>
  );
}
