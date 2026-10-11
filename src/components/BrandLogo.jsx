import uniflowLogo from '../assets/logo.svg'

export default function BrandLogo({ className = 'navbar__logo-img' }) {
  return (
    <span className="navbar__brand" aria-label="Uniflow Digital">
      <img className={`navbar__brand-image ${className}`} src={uniflowLogo} alt="Uniflow Digital" />
    </span>
  )
}