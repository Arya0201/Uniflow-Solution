import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteNavigation from './SiteNavigation.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function SiteLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.animate(
          [
            { opacity: 0, transform: 'translateY(22px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 650, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'both' },
        )
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    document.querySelectorAll('#main-content section, #main-content .service-card, #main-content .about__team-card').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <div className="app" id="app">
      <SiteNavigation />
      <main id="main-content">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}