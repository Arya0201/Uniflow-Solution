import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo.jsx'
import ContactForm from '../components/ContactForm.jsx'
import AdditionalServiceCards from '../components/AdditionalServiceCards.jsx'
import uniflowLogo from '../assets/logo.svg'
import video01 from '../assets/01.mp4'
import video02 from '../assets/02.mp4'
import video03 from '../assets/03.mp4'
import video04 from '../assets/04.mp4'
import video05 from '../assets/05.mp4'
import video06 from '../assets/06.mp4'
import video07 from '../assets/07.mp4'
import video08 from '../assets/08.mp4'

const demoReelVideos = [video01, video02, video03, video04, video05, video06,video07,video08]
const featuredClients = [
  { name: 'Balmukund Pride', logo: '/assets/client-logos/02.png' },
  {
    name: 'Apselon Technology',
    logo: '/assets/client-logos/01.png',
    imgStyle: { width: '82%', height: '82%', objectFit: 'contain', objectPosition: 'center' },
  },
  { name: 'Kids India', logo: '/assets/client-logos/03.png', featured: true },
  { name: 'Shivam Mobility', logo: '/assets/client-logos/04.png' },
  {
    name: 'RC',
    logo: '/assets/client-logos/05.png',
    imgStyle: { width: '88%', height: '56%', objectFit: 'contain', objectPosition: 'center center' },
  },
]

export default function Home() {
  useEffect(() => {
    const hero = document.querySelector('.hero')
    const background = hero?.querySelector('.hero__canvas-wrapper')
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!hero || !background || !supportsFinePointer || prefersReducedMotion) return undefined

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let animationFrame = 0

    const animate = () => {
      currentX += (targetX - currentX) * 0.1
      currentY += (targetY - currentY) * 0.1
      background.style.setProperty('--hero-parallax-x', `${currentX.toFixed(2)}px`)
      background.style.setProperty('--hero-parallax-y', `${currentY.toFixed(2)}px`)

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        animationFrame = window.requestAnimationFrame(animate)
      } else {
        animationFrame = 0
      }
    }

    const queueAnimation = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animate)
    }

    const handlePointerMove = (event) => {
      const bounds = hero.getBoundingClientRect()
      const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5
      const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5
      targetX = relativeX * -12
      targetY = relativeY * -8
      queueAnimation()
    }

    const resetPosition = () => {
      targetX = 0
      targetY = 0
      queueAnimation()
    }

    hero.addEventListener('pointermove', handlePointerMove)
    hero.addEventListener('pointerleave', resetPosition)

    return () => {
      hero.removeEventListener('pointermove', handlePointerMove)
      hero.removeEventListener('pointerleave', resetPosition)
      window.cancelAnimationFrame(animationFrame)
      background.style.removeProperty('--hero-parallax-x')
      background.style.removeProperty('--hero-parallax-y')
    }
  }, [])

  // ── Circular Carousel ──
  const n = featuredClients.length
  const CLONES = 2
  const loopCards = [
    ...featuredClients.slice(n - CLONES),
    ...featuredClients,
    ...featuredClients.slice(0, CLONES),
  ]
  const [loopIdx, setLoopIdx] = useState(CLONES + 2)   // start on Kids India
  const [animated, setAnimated] = useState(true)
  const timerRef = useRef(null)

  const activeIdx = ((loopIdx - CLONES) % n + n) % n

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setAnimated(true)
      setLoopIdx(prev => prev + 1)
    }, 2800)
  }

  useEffect(() => {
    startTimer()
    return () => clearInterval(timerRef.current)
  }, [])

  // After slide transition ends, snap to real position (no animation)
  useEffect(() => {
    if (loopIdx > CLONES + n - 1) {
      const t = setTimeout(() => {
        setAnimated(false)
        setLoopIdx(prev => prev - n)
      }, 560)
      return () => clearTimeout(t)
    }
    if (loopIdx < CLONES) {
      const t = setTimeout(() => {
        setAnimated(false)
        setLoopIdx(prev => prev + n)
      }, 560)
      return () => clearTimeout(t)
    }
  }, [loopIdx])

  // Re-enable animation after snap
  useEffect(() => {
    if (!animated) {
      const t = setTimeout(() => setAnimated(true), 30)
      return () => clearTimeout(t)
    }
  }, [animated])

  const goTo = (realIdx) => {
    clearInterval(timerRef.current)
    setAnimated(true)
    setLoopIdx(CLONES + realIdx)
    startTimer()
  }

  const CARD_W = 240
  const CARD_GAP = 20
  const trackOffset = `translateX(-${loopIdx * (CARD_W + CARD_GAP) + CARD_W / 2}px)`
  return (
    <>
    <section className="hero" id="home" aria-label="Hero section">
      <div className="hero__canvas-wrapper" aria-hidden="true">
        <div style={{"position":"relative","width":"100%","height":"100%","overflow":"hidden","pointerEvents":"auto","background":"transparent"}}>
          <div style={{"width":"100%","height":"100%"}}>
            <canvas data-engine="three.js r184" width="1913" height="841" style={{"display":"block","width":"1530.4px","height":"672.888px"}}>
            </canvas>
          </div>
        </div>
      </div>
      <div className="hero__overlay" aria-hidden="true">
      </div>
      <div className="hero__overlay-bottom" aria-hidden="true">
      </div>
      <div className="hero__content hero__content--visible">
        <div className="hero__badge">
          <span className="glow-dot">
          </span>
          <span>
            {"A creative digital studio for brands ready to grow with intention."}
          </span>
        </div>
        <h1 className="hero__title">
          <div className="hero__title-line">
            {"YOUR NEXT CHAPTER "}
            <span className="hero__title-yellow">
              {"STARTS HERE."}
            </span>
          </div>
          <div className="hero__title-line">
            {"LET'S MAKE IT "}
            <span className="hero__title-gradient">
              {"COUNT."}
            </span>
          </div>
        </h1>
        <p className="hero__sub">
          <span>We bring </span>
          <span className="hero__phrase">strategy and creativity together</span>
        </p>
        <p className="hero__description">
          {"A connected approach to brand building"}
          <br />
          {"We shape your story, create channel-ready content, and plan campaigns around the people you want to reach."}
        </p>
        <div className="hero__actions">
          <Link to="/contact" className="btn-primary hero__btn-primary" id="hero-work-btn">
            <span>
              {"Plan My Next Step"}
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7">
              </path>
            </svg>
          </Link>
          <Link to="/contact" className="btn-outline hero__btn-outline" id="hero-contact-btn">
            <span>
              {"Talk With Our Team"}
            </span>
          </Link>
        </div>
      </div>
    </section>
    {/* ── Services Ticker + Client Logos Strip ── */}
    <div className="marquee-block" aria-label="Services and clients">
      {/* Row 1 — Services ticker */}
      <div className="marquee-ticker" aria-hidden="true">
        <div className="marquee-ticker__track">
          {[...Array(3)].map((_, gi) => (
            <span className="marquee-ticker__group" key={gi}>
              {['BRANDING & LOGO','SOCIAL MEDIA','WEBSITE DESIGN','CONTENT CREATION','REELS & MORE',].map((item) => (
                <span className="marquee-ticker__item" key={item}>
                  <span className="marquee-ticker__star" aria-hidden="true">✦</span>
                  {item}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

    </div>
    {/* ── End Strip ── */}

    <section className="client-showcase" id="clients" aria-labelledby="client-showcase-title">
      <div className="client-showcase__inner">
        <p className="client-showcase__eyebrow"><span>Trusted By</span></p>
        <h2 className="client-showcase__title" id="client-showcase-title">
          <span>Amazing businesses</span>
          <span>choose <strong>Uniflow.</strong></span>
        </h2>
        <p className="client-showcase__intro">
          We're proud to work with brands, organizations, and teams who trust us to grow their digital presence.
        </p>
        {/* ── Circular Spotlight Carousel ── */}
        <div className="cs-carousel">
          <div className="cs-carousel__viewport">
            <div
              className="cs-carousel__track"
              style={{
                transform: trackOffset,
                transition: animated ? 'transform .55s cubic-bezier(.35,0,.15,1)' : 'none'
              }}
            >
              {loopCards.map((client, i) => {
                const dist = Math.abs(i - loopIdx)
                const distClass = Math.min(dist, 2)
                const realIdx = ((i - CLONES) % n + n) % n
                return (
                  <div
                    key={`lc-${i}`}
                    className={`cs-card cs-card--d${distClass}`}
                    onClick={() => goTo(realIdx)}
                    role="button"
                    tabIndex={0}
                    aria-label={client.name}
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      style={client.imgStyle || {}}
                    />
                  </div>
                )
              })}
            </div>
          </div>
          <p className="cs-carousel__label" key={activeIdx}>
            <span className="cs-carousel__label-dot" />
            {featuredClients[activeIdx].name}
          </p>
          <div className="cs-carousel__dots" role="tablist">
            {featuredClients.map((c, i) => (
              <button
                key={i}
                className={`cs-dot${i === activeIdx ? ' cs-dot--active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={c.name}
                aria-selected={i === activeIdx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
    <section className="services services--home-preview" id="services" aria-label="Our services">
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
                  {"Demo footage • Placeholder reel"}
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
          <Link className="btn-outline reels-section__more" to="/services">
            View all reels
          </Link>
        </div>
        <div className="services__intro" aria-labelledby="home-services-intro-title">
          <p className="services__intro-label">How we help</p>
          <h2 id="home-services-intro-title">Everything your brand needs to move forward.</h2>
          <p className="services__intro-copy">Choose the support you need today, with a team that keeps every part of your growth working together.</p>
        </div>
        <div className="services__grid">
          <article className="service-card service-card--visible" id="service-page-management" style={{"animationDelay":"0s","transform":"perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)"}}>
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
          <article className="service-card service-card--visible" id="service-meta-ads" style={{"animationDelay":"0.2s","transform":"perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)"}}>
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
          <article className="service-card service-card--visible" id="service-growth" style={{"animationDelay":"0.3s","transform":"perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)"}}>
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
        <div className="services__closing" aria-labelledby="home-services-closing-title">
          <h3 id="home-services-closing-title">One connected strategy, built around your goals.</h3>
          <p>Bring social, design, digital products, video, and performance marketing together to move your brand forward.</p>
        </div>
      </div>
    </section>
    <div className="section-divider" style={{"margin":"0px auto","maxWidth":"1280px"}}>
    </div>
    <section className="about" id="about" aria-label="About Uniflow Digital">
      <div className="container">
        <div className="about__grid">
          <div className="about__content about__content--visible">
            <div className="section-label">
              {"THE UNIFLOW APPROACH"}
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
              {"We bring social content, web and software development, brand design, video, and paid media into one considered plan, then refine it as we learn what resonates."}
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
                <strong>Vaidik Patel</strong>
                {" in December 2025, with "}
                <strong>Maitik Patel</strong>
                {" joining as Co-Founder, UniFlow is built on a shared vision of helping businesses grow through innovation, creativity, and smart digital solutions."}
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
      </div>
    </section>
    <div className="section-divider" style={{"margin":"0px auto","maxWidth":"1280px"}}>
    </div>
    <section className="pricing" id="pricing" aria-label="Pricing packages">
      <div className="container">
        <div className="pricing__header pricing__header--visible">
          <div className="section-label">
            {"MONTHLY SERVICE PLANS"}
          </div>
          <h2 className="section-title">
            {"Choose a plan for "}
            <span>
              {"your next stage"}
            </span>
          </h2>
          <p className="section-sub">
            {"Every plan starts with a three-month commitment. Meta ad spend is paid directly to the platform (from ₹500/day); 18% GST is added to our service fees."}
          </p>
        </div>
        <div className="pricing__grid">
          <div className="pricing__card  pricing__card--visible" style={{"animationDelay":"0s"}}>
            <div className="pricing__card-top">
              <h3 className="pricing__plan-name">
                {"Foundation"}
              </h3>
              <div className="pricing__price-wrap">
                <span className="pricing__amount">
                  {"₹30,000"}
                </span>
                <span className="pricing__period">
                  {"/month"}
                </span>
              </div>
            </div>
            <div className="pricing__highlights">
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"10"}
                </span>
                <span className="pricing__highlight-label">
                  {"Reels/mo"}
                </span>
              </div>
              <div className="pricing__highlight-sep">
              </div>
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"1"}
                </span>
                <span className="pricing__highlight-label">
                  {"Shoot"}
                </span>
              </div>
              <div className="pricing__highlight-sep">
              </div>
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"1"}
                </span>
                <span className="pricing__highlight-label">
                  {"Month"}
                </span>
              </div>
            </div>
            <ul className="pricing__features">
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"10 Reels per Month"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"1 Shoot Visit"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Minimum Term: 3 Months"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Meta Ads Budget: ₹500/day by Client"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Instagram Page Management"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Content Planning & Strategy"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Monthly Performance Report"}
              </li>
            </ul>
            <Link to="/contact" className="pricing__cta btn-outline" id="pricing-cta-basic">
              <span>
                    {"Discuss This Plan"}
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7">
                </path>
              </svg>
            </Link>
          </div>
          <div className="pricing__card pricing__card--popular pricing__card--visible" style={{"animationDelay":"0.12s"}}>
            <div className="pricing__popular-badge">
              {"FEATURED PLAN"}
            </div>
            <div className="pricing__card-top">
              <h3 className="pricing__plan-name">
                {"Momentum"}
              </h3>
              <div className="pricing__price-wrap">
                <span className="pricing__amount">
                  {"₹40,000"}
                </span>
                <span className="pricing__period">
                  {"/month"}
                </span>
              </div>
            </div>
            <div className="pricing__highlights">
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"15"}
                </span>
                <span className="pricing__highlight-label">
                  {"Reels/mo"}
                </span>
              </div>
              <div className="pricing__highlight-sep">
              </div>
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"2"}
                </span>
                <span className="pricing__highlight-label">
                  {"Shoots"}
                </span>
              </div>
              <div className="pricing__highlight-sep">
              </div>
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"1"}
                </span>
                <span className="pricing__highlight-label">
                  {"Month"}
                </span>
              </div>
            </div>
            <ul className="pricing__features">
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"15 Reels per Month"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"2 Shoot Visits"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Minimum Term: 3 Months"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Meta Ads Budget: ₹500/day by Client"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Instagram Page Management"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Content Planning & Strategy"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Influencer Marketing"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Monthly Performance Report"}
              </li>
            </ul>
            <Link to="/contact" className="pricing__cta btn-primary" id="pricing-cta-advanced">
              <span>
                    {"Discuss This Plan"}
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7">
                </path>
              </svg>
            </Link>
          </div>
          <div className="pricing__card  pricing__card--visible" style={{"animationDelay":"0.24s"}}>
            <div className="pricing__card-top">
              <h3 className="pricing__plan-name">
                {"Expansion"}
              </h3>
              <div className="pricing__price-wrap">
                <span className="pricing__amount">
                  {"₹70,000"}
                </span>
                <span className="pricing__period">
                  {"/month"}
                </span>
              </div>
            </div>
            <div className="pricing__highlights">
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"25"}
                </span>
                <span className="pricing__highlight-label">
                  {"Reels/mo"}
                </span>
              </div>
              <div className="pricing__highlight-sep">
              </div>
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"3"}
                </span>
                <span className="pricing__highlight-label">
                  {"Shoots"}
                </span>
              </div>
              <div className="pricing__highlight-sep">
              </div>
              <div className="pricing__highlight">
                <span className="pricing__highlight-value">
                  {"1"}
                </span>
                <span className="pricing__highlight-label">
                  {"Month"}
                </span>
              </div>
            </div>
            <ul className="pricing__features">
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"25 Reels per Month"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"3 Shoot Visits"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Minimum Term: 3 Months"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Meta Ads Budget: ₹500/day by Client"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Instagram Page Management"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Content Planning & Strategy"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Influencer Marketing"}
              </li>
              <li className="pricing__feature">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12">
                  </polyline>
                </svg>
                {"Priority Support & Performance Report"}
              </li>
            </ul>
            <Link to="/contact" className="pricing__cta btn-outline" id="pricing-cta-premium">
              <span>
                    {"Discuss This Plan"}
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7">
                </path>
              </svg>
            </Link>
          </div>
        </div>
        <p className="pricing__gst-note">
          {"Service fees exclude 18% GST. Meta budgets are paid directly to the platform. Rates cover Ahmedabad; travel for work outside the city is quoted separately."}
        </p>
      </div>
    </section>
    <div className="section-divider" style={{"margin":"0px auto","maxWidth":"1280px"}}>
    </div>
    <section className="contact" id="contact" aria-label="Contact us">
      <div className="container">
        <div className="contact__header contact__header--visible">
          <div className="section-label">
            {"LET'S START A CONVERSATION"}
          </div>
          <h2 className="section-title">
            {"Tell us what you're working "}
            <span>
              {"toward."}
            </span>
          </h2>
          <p className="section-sub">
            {"Share your goals and the challenge in front of you. We'll talk through a practical next step together."}
          </p>
        </div>
        <div className="contact__grid">
          <div className="contact__form-wrap contact__form-wrap--visible">
            <ContactForm />
          </div>
          <div className="contact__info contact__info--visible">
            <div className="contact__info-card">
              <h3 className="contact__info-heading">
                {"Contact Information"}
              </h3>
              <div className="contact__info-list">
                <div className="contact__info-item">
                  <div className="contact__info-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.47 6.47l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z">
                      </path>
                    </svg>
                  </div>
                  <div>
                    <span className="contact__info-label">
                      {"Phone"}
                    </span>
                    <a href="tel:+919328807463" className="contact__info-value">
                      {"+91 93288 07463"}
                    </a>
                  </div>
                </div>
                <div className="contact__info-item">
                  <div className="contact__info-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z">
                      </path>
                      <polyline points="22,6 12,13 2,6">
                      </polyline>
                    </svg>
                  </div>
                  <div>
                    <span className="contact__info-label">
                      {"Email"}
                    </span>
                    <a href="mailto:uniflowofficial@gmail.com" className="contact__info-value">
                      {"uniflowofficial@gmail.com"}
                    </a>
                  </div>
                </div>
                <div className="contact__info-item">
                  <div className="contact__info-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z">
                      </path>
                      <circle cx="12" cy="10" r="3">
                      </circle>
                    </svg>
                  </div>
                  <div>
                    <span className="contact__info-label">
                      {"Location"}
                    </span>
                    <a href="https://www.google.com/maps/search/?api=1&query=203%2C+second+floor%2C+Swagat+Rainforest+1%2C+Kudasan%2C+Gandhinagar%2C+Gujarat+382419" className="contact__info-value" target="_blank" rel="noopener noreferrer">
                      {"203, second floor, Swagat Rainforest 1, Kudasan, Gandhinagar, Gujarat 382419"}
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact__socials">
                <p className="contact__socials-label">
                  {"Follow Us"}
                </p>
                <div className="contact__socials-links">
                  <a href="https://www.instagram.com/uniflow.in?exln=MXdsZTZ6ODhrb3c4dA==" target="_blank" rel="noopener noreferrer" className="contact__social-btn" aria-label="Instagram" id="social-instagram">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5">
                      </rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z">
                      </path>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5">
                      </line>
                    </svg>
                  </a>
                  <a href="/contact#contact" className="contact__social-btn" aria-label="Facebook" id="social-facebook">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z">
                      </path>
                    </svg>
                  </a>
                  <a href="/contact#contact" className="contact__social-btn" aria-label="LinkedIn" id="social-linkedin">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                      </path>
                      <rect width="4" height="12" x="2" y="9">
                      </rect>
                      <circle cx="4" cy="4" r="2">
                      </circle>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="contact__availability">
                <span className="glow-dot">
                </span>
                <span>
                  {"Currently accepting new clients for September 2026"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
