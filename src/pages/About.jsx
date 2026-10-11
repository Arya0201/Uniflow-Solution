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
                    {"Gaurav Savaliya"}
                  </strong>
                  {" & "}
                  <strong>
                    {"Akash Padsala"}
                  </strong>
                  {" in "}
                  <strong>
                    {"2021"}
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
                <Link to="/testimonials" className="btn-outline" id="about-portfolio-btn">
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
                    {"Est. 2021"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="about__team" style={{"marginTop":"120px"}}>
            <div className="section-label" style={{"textAlign":"center"}}>
              {"THE PEOPLE BEHIND THE WORK"}
            </div>
            <h2 className="section-title" style={{"textAlign":"center","marginBottom":"64px"}}>
              {"Meet the "}
              <span>
                {"Meet the Uniflow Team"}
              </span>
            </h2>
            <div className="about__team-grid-leadership">
              <div className="about__team-card about__team-card--large">
                <div className="about__team-img-wrap">
                  <img alt="Gaurav Savaliya" className="about__team-img" loading="lazy" src="/assets/Artboard%2027-iDa7V_0l.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Gaurav"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Founder & CEO"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--large">
                <div className="about__team-img-wrap">
                  <img alt="Akash Padsala" className="about__team-img" loading="lazy" src="/assets/Artboard%2026-BvQoK2EL.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Akash"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Co-Founder & Director"}
                  </div>
                </div>
              </div>
            </div>
            <div className="about__team-grid-members">
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Umang goti" className="about__team-img" loading="lazy" src="/assets/Artboard%2018-fUSXgM-c.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Umang"}
                  </div>
                  <div className="about__team-pill-role">
                    {"HOD"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Viral Prajapati" className="about__team-img" loading="lazy" src="/assets/Artboard%201-CcpDt0hn.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Viral"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Sales"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Ravi Pandiya" className="about__team-img" loading="lazy" src="/assets/Artboard%202-BjazrZm8.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Ravi"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Sales"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Jahnvi Parekh" className="about__team-img" loading="lazy" src="/assets/Artboard%203-4e4bsmKm.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Jahnvi"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Sales"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Kinjal Parmar" className="about__team-img" loading="lazy" src="/assets/Artboard%208-BZ-87mNA.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Kinjal"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Sales"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Poojaba vaghela" className="about__team-img" loading="lazy" src="/assets/Artboard%2025-CrH28RRr.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Poojaba"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Sales"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Urvashi Parmar" className="about__team-img" loading="lazy" src="/assets/Artboard%204-CZ3z8bDM.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Urvashi"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Content Creator"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Gopi Bhoi" className="about__team-img" loading="lazy" src="/assets/Artboard%206-CYEyzI3q.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Gopi"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Social Media Manager"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Vaishali Bhoi" className="about__team-img" loading="lazy" src="/assets/Artboard%207-XNw7QM08.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Vaishali"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Social Media Manager"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Pradip Jadav" className="about__team-img" loading="lazy" src="/assets/Artboard%2010-TU1H_5uo.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Pradip"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Client Relationship Manager"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Pratik Kanpuriya" className="about__team-img" loading="lazy" src="/assets/Artboard%2012-7gV6HZb_.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Pratik"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Meta Ads Expert"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Ruhani Singh" className="about__team-img" loading="lazy" src="/assets/Artboard%205-Ua8BbYWP.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Ruhani"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Editor"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Disha Mistry" className="about__team-img" loading="lazy" src="/assets/Artboard%209-BKtxCbEf.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Disha"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Editor"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Bharat Prajapati" className="about__team-img" loading="lazy" src="/assets/Artboard%2016-Be-Lmu5y.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Bharat"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Editor"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Anuj Patel" className="about__team-img" loading="lazy" src="/assets/Artboard%2017-ZdAdCpVx.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Anuj"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Editor"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Yagnesh Kakadiya" className="about__team-img" loading="lazy" src="/assets/Artboard%2020-CghJfI43.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Yagnesh"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Editor"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Parth Patel" className="about__team-img" loading="lazy" src="/assets/Artboard%2022-CqYFZtFy.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Parth"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Editor"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Dipen Makvana" className="about__team-img" loading="lazy" src="/assets/Artboard%2013-Bmow820v.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Dipen"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Shoot"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Divyank Patel" className="about__team-img" loading="lazy" src="/assets/Artboard%2014-BsS1I5Qf.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Divyank"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Shoot"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Anurag Valvi" className="about__team-img" loading="lazy" src="/assets/Artboard%2015-DrIQSrOD.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Anurag"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Shoot"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Prithvi Rathva" className="about__team-img" loading="lazy" src="/assets/Artboard%2019-B0FXqX-T.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Prithvi"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Shoot"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Parth Patel" className="about__team-img" loading="lazy" src="/assets/Artboard%2021-CnIISP-B.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Parth"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Shoot"}
                  </div>
                </div>
              </div>
              <div className="about__team-card about__team-card--small">
                <div className="about__team-img-wrap">
                  <img alt="Ayush Darji" className="about__team-img" loading="lazy" src="/assets/Artboard%2023-BmWHxqON.jpg" />
                </div>
                <div className="about__team-pill">
                  <div className="about__team-pill-name">
                    {"Ayush"}
                  </div>
                  <div className="about__team-pill-role">
                    {"Video Shoot"}
                  </div>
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
