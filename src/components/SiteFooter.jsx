import { Link } from 'react-router-dom'
import ArrowIcon from './ArrowIcon.jsx'
import BrandLogo from './BrandLogo.jsx'

const pageLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Pricing', path: '/pricing' },
]

const serviceLinks = [
  'Social Media Management',
  'Website Design & Development',
  'Custom Software Development',
  'Graphic Design & Branding',
  'Professional Video Editing',
  'Meta Ads & Performance Marketing',
]

export default function SiteFooter() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer__top-line" aria-hidden="true" />
      <div className="footer__main container footer__main--visible">
        <div className="footer__brand">
          <Link className="footer__logo-wrap" aria-label="Uniflow Digital home" to="/">
            <BrandLogo className="footer__logo" />
          </Link>
          <p className="footer__tagline">
            Thoughtful digital strategy and creative work for brands ready to move with intention.
          </p>
        </div>
        <nav className="footer__col" aria-label="Footer navigation">
          <h2 className="footer__col-title">Explore</h2>
          <ul className="footer__list">
            {pageLinks.map(({ label, path }) => (
              <li key={path}>
                <Link className="footer__link" to={path}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__col">
          <h2 className="footer__col-title">What we do</h2>
          <ul className="footer__list">
            {serviceLinks.map((label) => (
              <li key={label}>
                <Link className="footer__link" to="/services">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__col footer__contact">
          <h2 className="footer__col-title">Have a project in mind?</h2>
          <p className="footer__tagline">
            Tell us where you want to go. We’ll help you find a practical way forward.
          </p>
          <Link className="btn-primary footer__cta" to="/contact">
            <span>Start a conversation</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="footer__bottom-inner container">
          <p className="footer__copy">
            © <strong>Uniflow Digital</strong>
          </p>
          <p className="footer__copy">Independent ideas. Intentional growth.</p>
        </div>
      </div>
    </footer>
  )
}