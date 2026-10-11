import { Link } from 'react-router-dom'

export default function Pricing() {
  return (
    <>
    <div className="pricing-page-wrapper" style={{"paddingTop":"80px"}}>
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
                <div className="pricing__card-toggle-container">
                  <div className="pricing__toggle pricing__toggle--card" role="group" aria-label="Billing period">
                    <button className="pricing__toggle-btn active">
                      {"Monthly"}
                    </button>
                    <button className="pricing__toggle-btn ">
                      {"Quarterly"}
                    </button>
                    <button className="pricing__toggle-btn ">
                      {"Annual"}
                    </button>
                  </div>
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
                <div className="pricing__card-toggle-container">
                  <div className="pricing__toggle pricing__toggle--card" role="group" aria-label="Billing period">
                    <button className="pricing__toggle-btn active">
                      {"Monthly"}
                    </button>
                    <button className="pricing__toggle-btn ">
                      {"Quarterly"}
                    </button>
                    <button className="pricing__toggle-btn ">
                      {"Annual"}
                    </button>
                  </div>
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
                <div className="pricing__card-toggle-container">
                  <div className="pricing__toggle pricing__toggle--card" role="group" aria-label="Billing period">
                    <button className="pricing__toggle-btn active">
                      {"Monthly"}
                    </button>
                    <button className="pricing__toggle-btn ">
                      {"Quarterly"}
                    </button>
                    <button className="pricing__toggle-btn ">
                      {"Annual"}
                    </button>
                  </div>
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
    </div>
    </>
  )
}
