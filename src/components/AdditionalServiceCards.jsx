import { Link } from 'react-router-dom'

const additionalServices = [
  {
    id: 'service-video-editing',
    title: 'Professional Video Editing',
    description: 'Shape raw footage into polished, platform-ready videos with thoughtful pacing, clear storytelling, and a consistent brand feel.',
    tags: ['Reels', 'Shorts', 'Editing', 'Motion Graphics'],
    icon: 'video',
  },
  {
    id: 'service-meta-performance',
    title: 'Meta Ads & Performance Marketing',
    description: 'Plan, launch, and optimize Meta campaigns across Facebook and Instagram to reach the right audience and grow measurable results.',
    tags: ['Facebook Ads', 'Instagram Ads', 'Lead Generation', 'ROAS'],
    icon: 'campaign',
  },
]

function ServiceIcon({ name }) {
  if (name === 'video') {
    return (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="m16 10 5-3v10l-5-3" />
      </svg>
    )
  }

  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 11 18-5-5 18-3-8-10-5Z" />
      <path d="m13 16 4-5" />
    </svg>
  )
}

export default function AdditionalServiceCards() {
  return additionalServices.map(({ id, title, description, tags, icon }, index) => (
    <article className="service-card service-card--visible" id={id} key={id} style={{ animationDelay: `${(index + 4) * 0.1}s` }}>
      <div className="service-card__glow" aria-hidden="true" />
      <div className="service-card__icon" aria-hidden="true">
        <ServiceIcon name={icon} />
      </div>
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__desc">{description}</p>
      <div className="service-card__tags">
        {tags.map((tag) => <span className="service-card__tag" key={tag}>{tag}</span>)}
      </div>
      <Link to="/contact" className="btn-outline service-card__cta">
        Contact us
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </article>
  ))
}