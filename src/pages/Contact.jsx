import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <>
    <div className="contact-page-wrapper" style={{"paddingTop":"80px"}}>
      <section className="contact" id="contact" aria-label="Contact us">
        <div className="container">
          <div className="contact__header contact__header--visible">
            <div className="section-label">
              {"LET'S START A CONVERSATION"}
            </div>
            <h2 className="section-title">
              {"Tell us what you're working "}
              <span>
                {"toward."}
              </span>
            </h2>
            <p className="section-sub">
              {"Share your goals and the challenge in front of you. We'll talk through a practical next step together."}
            </p>
          </div>
          <div className="contact__grid">
            <div className="contact__form-wrap contact__form-wrap--visible">
              <ContactForm />
            </div>
            <div className="contact__info contact__info--visible">
              <div className="contact__info-card">
                <h3 className="contact__info-heading">
                  {"Contact Information"}
                </h3>
                <div className="contact__info-list">
                  <div className="contact__info-item">
                    <div className="contact__info-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.47 6.47l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z">
                        </path>
                      </svg>
                    </div>
                    <div>
                      <span className="contact__info-label">
                        {"Phone"}
                      </span>
                      <a href="tel:+919328807463" className="contact__info-value">
                        {"+91 93288 07463"}
                      </a>
                    </div>
                  </div>
                  <div className="contact__info-item">
                    <div className="contact__info-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z">
                        </path>
                        <polyline points="22,6 12,13 2,6">
                        </polyline>
                      </svg>
                    </div>
                    <div>
                      <span className="contact__info-label">
                        {"Email"}
                      </span>
                      <a href="mailto:uniflowofficial@gmail.com" className="contact__info-value">
                        {"uniflowofficial@gmail.com"}
                      </a>
                    </div>
                  </div>
                  <div className="contact__info-item">
                    <div className="contact__info-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z">
                        </path>
                        <circle cx="12" cy="10" r="3">
                        </circle>
                      </svg>
                    </div>
                    <div>
                      <span className="contact__info-label">
                        {"Location"}
                      </span>
                      <a href="https://www.google.com/maps/search/?api=1&query=203%2C+second+floor%2C+Swagat+Rainforest+1%2C+Kudasan%2C+Gandhinagar%2C+Gujarat+382419" className="contact__info-value" target="_blank" rel="noopener noreferrer">
                        {"203, second floor, Swagat Rainforest 1, Kudasan, Gandhinagar, Gujarat 382419"}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="contact__socials">
                  <p className="contact__socials-label">
                    {"Follow Us"}
                  </p>
                  <div className="contact__socials-links">
                    <a href="https://www.instagram.com/uniflow.in?exln=MXdsZTZ6ODhrb3c4dA==" target="_blank" rel="noopener noreferrer" className="contact__social-btn" aria-label="Instagram" id="social-instagram">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5">
                        </rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z">
                        </path>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5">
                        </line>
                      </svg>
                    </a>
                    <button type="button" className="contact__social-btn" aria-label="Facebook link unavailable" disabled id="social-facebook">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z">
                        </path>
                      </svg>
                    </button>
                    <button type="button" className="contact__social-btn" aria-label="LinkedIn link unavailable" disabled id="social-linkedin">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z">
                        </path>
                        <rect width="4" height="12" x="2" y="9">
                        </rect>
                        <circle cx="4" cy="4" r="2">
                        </circle>
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="contact__availability">
                  <span className="glow-dot">
                  </span>
                  <span>
                    {"Currently accepting new clients"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}
