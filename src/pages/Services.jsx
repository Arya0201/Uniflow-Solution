import { Link } from 'react-router-dom'
import uniflowLogo from '../assets/logo.svg'
import AdditionalServiceCards from '../components/AdditionalServiceCards.jsx'

export default function Services() {
  return (
    <>
    <div className="services-page-wrapper" style={{"paddingTop":"80px"}}>
      <section className="services" id="services" aria-label="Our services">
        <div className="container">
          <div className="services__hero">
            <div className="services__header services__header--visible">
              <div className="section-label">
                {"OUR SERVICES"}
              </div>
              <h2 className="section-title">
                {"CREATIVE THAT "}
                <span>
                  {"CONNECTS"}
                </span>
                <br />
                {"STRATEGY THAT MOVES BRANDS FORWARD"}
              </h2>
              <p className="section-sub">
                {"From social media and brand design to websites, software, video, and performance marketing, we bring the right digital work together."}
              </p>
            </div>
            <div className="services__brand-visual" aria-hidden="true">
              <img src={uniflowLogo} alt="" />
            </div>
          </div>
          <div className="reels-section">
            <div className="reels-section__info">
              <span className="reels-section__badge">
                {"DEMO REELS"}
              </span>
              <h3 className="reels-section__title">
                {"Short-form stories, in motion."}
              </h3>
              <p className="reels-section__desc">
                {"These studio clips are temporary examples. Add your own campaign footage here before launch."}
              </p>
            </div>
            <div className="reels-grid">
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/01.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Studio sample clip"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/02.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/03.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/04.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/05.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/06.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/07.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              <div className="reel-card ">
                <div className="reel-card__media">
                  <video src="/assets/demo/08.mp4"  className="reel-card__video-player" autoPlay controls controlsList="nodownload nofullscreen noremoteplayback" disablePictureInPicture disableRemotePlayback playsInline loop muted preload="metadata">
                  </video>
                </div>
                <div className="reel-card__footer-views">
                  <span className="reel-card__tagline">
                    {"Demo footage • Placeholder reel"}
                  </span>
                </div>
              </div>
              
            </div>
          </div>
          <div className="services__intro" aria-labelledby="services-intro-title">
            <p className="services__intro-label">How we help</p>
            <h2 id="services-intro-title">Everything your brand needs to move forward.</h2>
            <p className="services__intro-copy">Choose the support you need today, with a team that keeps every part of your growth working together.</p>
          </div>
          <div className="services__grid">
            <article className="service-card service-card--visible" id="service-page-management" style={{"animationDelay":"0s"}}>
              <div className="service-card__glow" aria-hidden="true">
              </div>
              <div className="service-card__icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5">
                  </rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z">
                  </path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5">
                  </line>
                </svg>
              </div>
              <h3 className="service-card__title">
                {"Social Media Management"}
              </h3>
              <p className="service-card__desc">
                {"Plan a steady stream of posts, stories, and short videos that sound like your brand and give your audience a reason to return."}
              </p>
              <div className="service-card__tags">
                <span className="service-card__tag">
                  {"Content Strategy"}
                </span>
                <span className="service-card__tag">
                  {"Reels"}
                </span>
                <span className="service-card__tag">
                  {"Engagement"}
                </span>
                <span className="service-card__tag">
                  {"Brand Growth"}
                </span>
              </div>
              <Link to="/contact" className="btn-outline service-card__cta">
                Contact us
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
            <article className="service-card service-card--visible" id="service-influencer" style={{"animationDelay":"0.1s","transform":"perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)"}}>
              <div className="service-card__glow" aria-hidden="true">
              </div>
              <div className="service-card__icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="13" rx="2">
                  </rect>
                  <path d="M8 21h8M12 17v4">
                  </path>
                </svg>
              </div>
              <h3 className="service-card__title">
                {"Website Design & Development"}
              </h3>
              <p className="service-card__desc">
                {"Design and build responsive websites that make your brand clear, guide visitors, and turn interest into action."}
              </p>
              <div className="service-card__tags">
                <span className="service-card__tag">
                  {"Website Design"}
                </span>
                <span className="service-card__tag">
                  {"UI/UX"}
                </span>
                <span className="service-card__tag">
                  {"Responsive"}
                </span>
                <span className="service-card__tag">
                  {"SEO-ready"}
                </span>
              </div>
              <Link to="/contact" className="btn-outline service-card__cta">
                Contact us
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
            <article className="service-card service-card--visible" id="service-meta-ads" style={{"animationDelay":"0.2s"}}>
              <div className="service-card__glow" aria-hidden="true">
              </div>
              <div className="service-card__icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-7-2 6">
                  </path>
                </svg>
              </div>
              <h3 className="service-card__title">
                {"Custom Software Development"}
              </h3>
              <p className="service-card__desc">
                {"Build tailored software that streamlines your workflows, connects your tools, and supports the way your business operates."}
              </p>
              <div className="service-card__tags">
                <span className="service-card__tag">
                  {"Web Apps"}
                </span>
                <span className="service-card__tag">
                  {"Automation"}
                </span>
                <span className="service-card__tag">
                  {"Integrations"}
                </span>
                <span className="service-card__tag">
                  {"Scalable"}
                </span>
              </div>
              <Link to="/contact" className="btn-outline service-card__cta">
                Contact us
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
            <article className="service-card service-card--visible" id="service-growth" style={{"animationDelay":"0.3s"}}>
              <div className="service-card__glow" aria-hidden="true">
              </div>
              <div className="service-card__icon" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 19 7-7 3 3-7 7-4 1 1-4Z">
                  </path>
                  <path d="m18 13 3 3M2 22l6-6">
                  </path>
                </svg>
              </div>
              <h3 className="service-card__title">
                {"Graphic Design & Branding"}
              </h3>
              <p className="service-card__desc">
                {"Create a distinctive visual identity and cohesive brand assets that help your business stand out everywhere it shows up."}
              </p>
              <div className="service-card__tags">
                <span className="service-card__tag">
                  {"Logo Design"}
                </span>
                <span className="service-card__tag">
                  {"Brand Identity"}
                </span>
                <span className="service-card__tag">
                  {"Print & Digital"}
                </span>
                <span className="service-card__tag">
                  {"Creative"}
                </span>
              </div>
              <Link to="/contact" className="btn-outline service-card__cta">
                Contact us
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
            <AdditionalServiceCards />
          </div>
          <div className="services__closing" aria-labelledby="services-closing-title">
            <h3 id="services-closing-title">One connected strategy, built around your goals.</h3>
            <p>Bring social, design, digital products, video, and performance marketing together to move your brand forward.</p>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
