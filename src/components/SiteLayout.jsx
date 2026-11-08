import { useCallback, useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteNavigation from './SiteNavigation.jsx'
import SiteFooter from './SiteFooter.jsx'
import BrandLogo from './BrandLogo.jsx'
import DiwaliFireworks from './DiwaliFireworks.jsx'
import PageMetadata from './PageMetadata.jsx'

export default function SiteLayout() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return window.sessionStorage.getItem('uniflow-intro-seen') !== 'true'
    } catch {
      return true
    }
  })
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoaderLeaving, setIsLoaderLeaving] = useState(false)
  const [showDiwaliFireworks, setShowDiwaliFireworks] = useState(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
      return window.sessionStorage.getItem('uniflow-intro-seen') !== 'true'
    } catch {
      return true
    }
  })
  const cursorRef = useRef(null)
  const progressRef = useRef(null)
  const finishDiwaliFireworks = useCallback(() => setShowDiwaliFireworks(false), [])

  useEffect(() => {
    if (!isLoading) return undefined

    try {
      window.sessionStorage.setItem('uniflow-intro-seen', 'true')
    } catch {
      // Continue showing the intro if browser storage is unavailable.
    }

    const previousOverflow = document.body.style.overflow
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reducedMotion ? 350 : 1700
    let animationFrame = 0
    let hideTimeout = 0
    let startTime

    document.body.style.overflow = 'hidden'

    const advanceProgress = (timestamp) => {
      if (startTime === undefined) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setLoadingProgress(Math.round((1 - ((1 - progress) ** 3)) * 100))

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(advanceProgress)
      } else {
        setIsLoaderLeaving(true)
        hideTimeout = window.setTimeout(() => setIsLoading(false), reducedMotion ? 0 : 450)
      }
    }

    animationFrame = window.requestAnimationFrame(advanceProgress)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(hideTimeout)
      document.body.style.overflow = previousOverflow
    }
  }, [isLoading])

  useEffect(() => {
    const cursor = cursorRef.current
    const progress = progressRef.current
    const root = document.documentElement
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let targetX = -100
    let targetY = -100
    let currentX = targetX
    let currentY = targetY
    let cursorFrame = 0
    let progressFrame = 0

    const animateCursor = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      cursor.style.setProperty('--cursor-x', `${currentX.toFixed(2)}px`)
      cursor.style.setProperty('--cursor-y', `${currentY.toFixed(2)}px`)

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        cursorFrame = window.requestAnimationFrame(animateCursor)
      } else {
        cursorFrame = 0
      }
    }

    const handlePointerMove = (event) => {
      if (!supportsFinePointer || prefersReducedMotion || event.pointerType !== 'mouse') return
      targetX = event.clientX
      targetY = event.clientY
      cursor.classList.add('is-visible')
      if (!cursorFrame) cursorFrame = window.requestAnimationFrame(animateCursor)
    }

    const handlePointerOver = (event) => {
      if (!supportsFinePointer || prefersReducedMotion) return
      const target = event.target instanceof Element ? event.target : null
      cursor.classList.toggle('is-hovering', Boolean(target?.closest('a, button, input, textarea, select, [role="button"]')))
    }

    const handlePointerDown = () => cursor.classList.add('is-pressed')
    const handlePointerUp = () => cursor.classList.remove('is-pressed')
    const handlePointerOut = (event) => {
      if (event.relatedTarget === null) cursor.classList.remove('is-visible', 'is-hovering', 'is-pressed')
    }
    const handleWindowBlur = () => cursor.classList.remove('is-visible', 'is-hovering', 'is-pressed')

    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0
      progress.style.transform = `scaleX(${scrollProgress})`
      progressFrame = 0
    }

    const scheduleProgressUpdate = () => {
      if (!progressFrame) progressFrame = window.requestAnimationFrame(updateProgress)
    }

    if (supportsFinePointer && !prefersReducedMotion) {
      root.dataset.cursorFollower = 'true'
      document.addEventListener('pointermove', handlePointerMove, { passive: true })
      document.addEventListener('pointerover', handlePointerOver)
      document.addEventListener('pointerdown', handlePointerDown)
      document.addEventListener('pointerup', handlePointerUp)
      document.addEventListener('pointerout', handlePointerOut)
      window.addEventListener('blur', handleWindowBlur)
    }

    window.addEventListener('scroll', scheduleProgressUpdate, { passive: true })
    window.addEventListener('resize', scheduleProgressUpdate)
    updateProgress()

    return () => {
      root.removeAttribute('data-cursor-follower')
      document.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('blur', handleWindowBlur)
      window.removeEventListener('scroll', scheduleProgressUpdate)
      window.removeEventListener('resize', scheduleProgressUpdate)
      window.cancelAnimationFrame(cursorFrame)
      window.cancelAnimationFrame(progressFrame)
    }
  }, [])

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
      <PageMetadata />
      {isLoading && (
        <div className={`initial-loader${isLoaderLeaving ? ' initial-loader--leaving' : ''}`} role="status" aria-live="polite">
          <div className="initial-loader__content">
            <BrandLogo className="initial-loader__logo" />
            <p className="initial-loader__tagline">CREATIVE STRATEGY · CONTENT · GROWTH</p>
            <div
              className="initial-loader__track"
              role="progressbar"
              aria-label="Loading Uniflow Digital"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={loadingProgress}
            >
              <span className="initial-loader__fill" style={{ width: `${loadingProgress}%` }} />
            </div>
            <p className="initial-loader__percentage">{String(loadingProgress).padStart(3, '0')}%</p>
          </div>
        </div>
      )}
      {!isLoading && showDiwaliFireworks && (
        <DiwaliFireworks onComplete={finishDiwaliFireworks} />
      )}
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="cursor-follower" ref={cursorRef} aria-hidden="true" />
      <SiteNavigation />
      <main id="main-content" aria-busy={isLoading}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}