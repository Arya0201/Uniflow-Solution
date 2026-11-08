import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'GROWTH PLAN',
    price: '₹7,999',
    reels: 8,
    shoots: 1,
    features: [
      '8 Reels per Month',
      '1 Professional Shoot Visit',
      'Minimum Term: 3 Months',
      'Instagram Page Management',
      'Content Planning & Strategy',
      'Basic Graphic Design Support',
      'Captions & Hashtag Optimization',
      'Monthly Performance Report',
    ],
  },
  {
    name: 'GROWTH PLUS PLAN',
    price: '₹12,999',
    reels: 12,
    shoots: 2,
    featured: true,
    features: [
      '12 Reels per Month',
      '2 Professional Shoot Visits',
      'Minimum Term: 3 Months',
      'Instagram Page Management',
      'Content Planning & Strategy',
      'Graphic Design Support',
      'Captions & Hashtag Optimization',
      'Meta Ads Campaign Management',
      'Monthly Performance Report',
    ],
  },
  {
    name: 'GROWTH PRO PLAN',
    price: '₹19,999',
    reels: 20,
    shoots: 3,
    features: [
      '20 Reels per Month',
      '3 Professional Shoot Visits',
      'Minimum Term: 3 Months',
      'Instagram Page Management',
      'Advanced Content Planning & Strategy',
      'Graphic Design Support',
      'Captions & Hashtag Optimization',
      'Meta Ads Campaign Management',
      'Priority Support',
      'Monthly Performance Report',
    ],
  },
]

function PlanCard({ plan, index }) {
  return (
    <div
      className={`pricing__card${plan.featured ? ' pricing__card--popular' : ''} pricing__card--visible`}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      {plan.featured && (
        <div className="pricing__popular-badge">
          FEATURED PLAN – MOST POPULAR
        </div>
      )}
      <div className="pricing__card-top">
        <h3 className="pricing__plan-name">{plan.name}</h3>
        <div className="pricing__price-wrap">
          <span className="pricing__amount">{plan.price}</span>
          <span className="pricing__period">/month</span>
        </div>
      </div>
      <div className="pricing__highlights">
        <div className="pricing__highlight">
          <span className="pricing__highlight-value">{plan.reels}</span>
          <span className="pricing__highlight-label">Reels/mo</span>
        </div>
        <div className="pricing__highlight-sep" />
        <div className="pricing__highlight">
          <span className="pricing__highlight-value">{plan.shoots}</span>
          <span className="pricing__highlight-label">
            {plan.shoots === 1 ? 'Shoot' : 'Shoots'}
          </span>
        </div>
        <div className="pricing__highlight-sep" />
        <div className="pricing__highlight">
          <span className="pricing__highlight-value">1</span>
          <span className="pricing__highlight-label">Month</span>
        </div>
      </div>
      <ul className="pricing__features">
        {plan.features.map((feature) => (
          <li className="pricing__feature" key={feature}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <Link
        to="/contact"
        className={`pricing__cta ${plan.featured ? 'btn-primary' : 'btn-outline'}`}
        id={`pricing-cta-${index + 1}`}
      >
        <span>Discuss This Plan</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  )
}

export default function PricingPlans() {
  return (
    <section className="pricing" id="pricing" aria-label="Pricing packages">
      <div className="container">
        <div className="pricing__header pricing__header--visible">
          <div className="section-label">MONTHLY SERVICE PLANS</div>
          <h2 className="section-title">
            Choose a plan for <span>your next stage</span>
          </h2>
          <p className="section-sub">
            Every plan starts with a three-month commitment. 18% GST is added
            to our service fees.
          </p>
        </div>
        <div className="pricing__grid">
          {plans.map((plan, index) => (
            <PlanCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>
        <p className="pricing__gst-note">
          Service fees exclude 18% GST. Rates cover Ahmedabad; travel for work
          outside the city is quoted separately.
        </p>
      </div>
    </section>
  )
}
