import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__content">
        <p className="not-found__code" aria-hidden="true">404</p>
        <p className="not-found__eyebrow">Page not found</p>
        <h1 className="not-found__title" id="not-found-title">
          This page isn't here<span>.</span>
        </h1>
        <p className="not-found__description">
          The address may be outdated, or the page may have moved. Choose a place to continue.
        </p>
        <div className="not-found__actions">
          <Link className="btn-primary" to="/">
            <span>Back to Home</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link className="btn-outline" to="/services">Explore Services</Link>
        </div>
      </div>
    </section>
  )
}