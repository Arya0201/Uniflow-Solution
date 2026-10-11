import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ArrowIcon from './ArrowIcon.jsx'
import BrandLogo from './BrandLogo.jsx'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Testimonial', path: '/testimonials' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
]

export default function SiteNavigation() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', updateNavbar, { passive: true })
    return () => window.removeEventListener('scroll', updateNavbar)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} id="navbar">
        <div className="navbar__container">
          <Link className="navbar__logo" aria-label="Uniflow Home" to="/">
            <BrandLogo />
          </Link>
          <ul className="navbar__links" role="navigation" aria-label="Main navigation">
            {navigation.map(({ label, path }) => (
              <li key={path}>
                <Link
                  className={`navbar__link${isActive(path) ? ' navbar__link--active' : ''}`}
                  to={path}
                  aria-current={isActive(path) ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="navbar__actions">
            <Link className="btn-primary navbar__cta" id="navbar-cta" to="/contact">
              <span>Get Quote</span>
              <ArrowIcon />
            </Link>
            <button
              type="button"
              className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
              aria-label="Toggle mobile menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <div
        className={`navbar__mobile-overlay${menuOpen ? ' navbar__mobile-overlay--open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="navbar__mobile-menu" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="navbar__mobile-header">
            <BrandLogo className="navbar__mobile-logo" />
            <button type="button" className="navbar__mobile-close" aria-label="Close menu" onClick={closeMenu}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <ul className="navbar__mobile-links">
            {navigation.map(({ label, path }, index) => (
              <li key={path} style={{ animationDelay: `${index * 0.07}s` }}>
                <Link
                  className={`navbar__mobile-link${isActive(path) ? ' navbar__mobile-link--active' : ''}`}
                  to={path}
                  aria-current={isActive(path) ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className="glow-dot" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn-primary navbar__mobile-cta" id="mobile-cta" to="/contact" onClick={closeMenu}>
            <span>Get a Free Quote</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </>
  )
}