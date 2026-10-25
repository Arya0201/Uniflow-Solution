import { Link } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'

export default function About() {
  return (
    <>
    <div className="about-page-wrapper" style={{"paddingTop":"80px"}}>
      <section className="about" id="about" aria-label="About Uniflow Digital">
        <div className="container">
          <div className="about__grid">
            <div className="about__content about__content--visible">
              <div className="section-label">
                {"ABOUT UNIFLOW DIGITAL"}
              </div>
              <h2 className="section-title">
                <div className="about__title-line">
                  {"THOUGHTFUL DIGITAL WORK "}
                  <span>
                    {"STARTS WITH PEOPLE."}
                  </span>
                </div>
                <div className="about__title-line">
                  {"STRATEGY GIVES IDEAS "}
                  <span>
                    {"DIRECTION."}
                  </span>
                </div>
              </h2>
              <p className="about__text">
                {"Good digital work begins with listening: to your audience, your team, and the goals behind the brief."}
              </p>
              <p className="about__text">
                {"We bring design, content, creator partnerships, and paid media into one considered plan, then refine it as we learn what resonates."}
              </p>
              <blockquote className="about__founding-quote">
                <svg className="about__quote-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z">
                  </path>
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z">
                  </path>
                </svg>
                <p>
                  {"Founded by "}
                  <strong>
                    {"Vaidik Patel"}
                  </strong>
                  {" & "}
                  <strong>
                    {"Maitik Patel"}
                  </strong>
                  {" in "}
                  <strong>
                    {"2026"}
                  </strong>
                  {", Uniflow Digital brings creative thinking and practical digital strategy together for growing brands."}
                </p>
              </blockquote>
              <div className="about__actions">
                <Link to="/contact" className="btn-primary" id="about-contact-btn">
                  <span>
                    {"Discuss a Project"}
                  </span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7">
                    </path>
                  </svg>
                </Link>
                <Link to="/services" className="btn-outline" id="about-portfolio-btn">
                  {"Explore Our Approach"}
                </Link>
              </div>
            </div>
            <div className="about__visual about__visual--visible" aria-hidden="true">
              <div className="about__canvas-wrap">
                <div style={{"position":"relative","width":"100%","height":"100%","overflow":"hidden","pointerEvents":"auto"}}>
                  <div style={{"width":"100%","height":"100%"}}>
                    <canvas data-engine="three.js r184" width="718" height="718" style={{"display":"block","width":"574.4px","height":"574.4px"}}>
                    </canvas>
                  </div>
                </div>
              </div>
              <div className="about__logo-badge">
                <BrandLogo className="about__logo" />
                <div className="about__badge-text">
                  <span>
                    {"Est. 2026"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Founders Section ── */}
          <div className="about__team">
            <div className="section-label" style={{"justifyContent":"center"}}>
              {"THE PEOPLE BEHIND THE WORK"}
            </div>
            <h2 className="section-title" style={{"textAlign":"center","marginBottom":"64px"}}>
              {"Meet the "}
              <span>
                {"Uniflow Founders"}
              </span>
            </h2>
            <div className="about__founders-grid">
              {/* Vaidik — Founder */}
              <div className="about__founder-card">
                <div className="about__founder-img-wrap">
                  <img
                    alt="Vaidik Patel — Founder"
                    className="about__founder-img"
                    loading="lazy"
                    src="/assets/vaidik.png"
                  />
                  <div className="about__founder-glow" aria-hidden="true" />
                </div>
                <div className="about__founder-info">
                  <h3 className="about__founder-name">Vaidik Patel</h3>
                  <span className="about__founder-role">Founder</span>
                  <p className="about__founder-bio">
                    Visionary behind Uniflow Digital, driving creative strategy and brand growth for businesses across India.
                  </p>
                </div>
              </div>

              {/* Maitik — Co-Founder & CEO */}
              <div className="about__founder-card">
                <div className="about__founder-img-wrap">
                  <img
                    alt="Maitik Patel — Co-Founder & CEO"
                    className="about__founder-img"
                    loading="lazy"
                    src="/assets/maitik.png"
                  />
                  <div className="about__founder-glow" aria-hidden="true" />
                </div>
                <div className="about__founder-info">
                  <h3 className="about__founder-name">Maitik Patel</h3>
                  <span className="about__founder-role">Co-Founder &amp; CEO</span>
                  <p className="about__founder-bio">
                    Leading day-to-day operations and client partnerships, turning digital strategy into measurable results.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
    </>
  )
}
