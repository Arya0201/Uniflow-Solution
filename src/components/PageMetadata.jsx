import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import uniflowLogo from '../assets/logo.svg'

const SITE_URL = 'https://www.uniflowofficial.in'

const pages = {
  '/': {
    title: 'Uniflow Digital | Creative Digital Agency in Gandhinagar',
    description: 'Uniflow Digital brings strategy and creativity together through social media, brand design, websites, software, video, and performance marketing in Gandhinagar and Ahmedabad.',
  },
  '/services': {
    title: 'Digital Marketing & Creative Services | Uniflow Digital',
    description: 'Explore Uniflow Digital services, including social media management, brand design, website and software development, video production, and performance marketing.',
  },
  '/about': {
    title: 'About Uniflow Digital | Creative Studio in Gandhinagar',
    description: 'Meet Uniflow Digital, a Gandhinagar creative studio connecting thoughtful strategy, design, content, web development, and digital growth for businesses.',
  },
  '/pricing': {
    title: 'Digital Marketing & Creative Services Pricing | Uniflow Digital',
    description: 'Review Uniflow Digital service plans and pricing for social media, creative, web, and marketing support for businesses in Ahmedabad and beyond.',
  },
  '/contact': {
    title: 'Contact Uniflow Digital | Gandhinagar, Gujarat',
    description: 'Talk with Uniflow Digital about your next project. Contact our team in Kudasan, Gandhinagar, Gujarat, to discuss creative, web, and marketing services.',
  },
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }

  element.setAttribute('content', content)
}

export default function PageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const page = pages[normalizedPath] ?? {
      title: 'Page Not Found | Uniflow Digital',
      description: 'The page you are looking for could not be found. Visit Uniflow Digital to explore our creative and digital services.',
      noIndex: true,
    }
    const canonicalUrl = `${SITE_URL}${normalizedPath}`
    const imageUrl = new URL(uniflowLogo, SITE_URL).href

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.noIndex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:site_name', 'Uniflow Digital')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', imageUrl)
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', imageUrl)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = canonicalUrl

    const businessUrl = `${SITE_URL}/`
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': `${businessUrl}#business`,
          name: 'Uniflow Digital',
          url: businessUrl,
          logo: imageUrl,
          image: imageUrl,
          telephone: '+91 93288 07463',
          email: 'uniflowofficial@gmail.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '203, second floor, Swagat Rainforest 1, Kudasan',
            addressLocality: 'Gandhinagar',
            addressRegion: 'Gujarat',
            postalCode: '382419',
            addressCountry: 'IN',
          },
          areaServed: ['Gandhinagar', 'Ahmedabad', 'India'],
          sameAs: ['https://www.instagram.com/uniflow.in/'],
        },
        {
          '@type': 'WebSite',
          '@id': `${businessUrl}#website`,
          url: businessUrl,
          name: 'Uniflow Digital',
          publisher: { '@id': `${businessUrl}#business` },
        },
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: page.title,
          description: page.description,
          isPartOf: { '@id': `${businessUrl}#website` },
        },
      ],
    }

    let schema = document.head.querySelector('#page-structured-data')
    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'page-structured-data'
      schema.type = 'application/ld+json'
      document.head.append(schema)
    }
    schema.textContent = JSON.stringify(structuredData)
  }, [pathname])

  return null
}