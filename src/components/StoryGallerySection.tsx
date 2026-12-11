import { ABOUT_DETAILS, PORTRAITS, PROFILE } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface StoryGallerySectionProps {
  onExpandImage: (src: string, alt: string, caption?: string) => void;
}

export function StoryGallerySection({ onExpandImage }: StoryGallerySectionProps) {
  return (
    <>
      <section id="education" className="section-block">
        <div className="shell">
          <header className="section-header-split">
            <div className="section-index-tag">04 // EDUCATION</div>
            <div className="section-header-copy">
              <h2 className="section-heading">Academic Foundation &amp; Verified Credentials</h2>
              <p className="section-lead">
                Strong undergraduate computer science foundation at VIT Chennai complemented by verified Google Cloud and Generative AI certifications.
              </p>
            </div>
          </header>

          <div className="credentials-grid">
            <article className="credential-panel reveal-card">
              <div className="credential-edu-layout">
                <div className="cgpa-dial-wrap" aria-label={`CGPA ${PROFILE.education.cgpa}`}>
                  <svg viewBox="0 0 110 110" className="cgpa-dial-svg">
                    <defs>
                      <linearGradient id="cgpa-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                    <circle cx="55" cy="55" r="46" className="cgpa-track-ring" />
                    <circle
                      cx="55"
                      cy="55"
                      r="46"
                      className="cgpa-progress-ring"
                      strokeDasharray="289"
                      strokeDashoffset="51"
                    />
                  </svg>
                  <div className="cgpa-dial-center">
                    <span className="cgpa-big">8.23</span>
                    <span className="cgpa-small">/ 10</span>
                  </div>
                </div>

                <div>
                  <span className="credential-period">{PROFILE.education.period}</span>
                  <h3 className="credential-institution">{PROFILE.education.institution}</h3>
                  <p className="credential-degree">{PROFILE.education.degree}</p>
                  <p className="credential-notes">
                    Coursework across Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, System Design, and Computer Vision.
                  </p>
                </div>
              </div>
            </article>

            <article className="credential-panel reveal-card">
              <div className="credential-top">
                <span className="credential-period">Verified Google Cloud Skills</span>
                <span className="cgpa-badge">2024</span>
              </div>
              <h3 className="credential-institution">Certifications &amp; Badges</h3>
              <ul className="certs-clean-list">
                {PROFILE.certifications.map((cert) => (
                  <li key={cert.title} className="cert-item">
                    <div>
                      <span className="cert-name">{cert.title}</span>
                      <span className="cert-meta">
                        {' '}· {cert.issuer} ({cert.year})
                      </span>
                    </div>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cert-verify-link"
                    >
                      <span>Verify</span>
                      <ArrowUpRightIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="section-block section-subtle">
        <div className="shell">
          <header className="section-header-split">
            <div className="section-index-tag">05 // ABOUT</div>
            <div className="section-header-copy">
              <h2 className="section-heading">Engineering Approach &amp; Background</h2>
            </div>
          </header>

          <div className={`about-layout ${PORTRAITS.length === 0 ? 'about-layout--single' : ''}`}>
            <div className="about-left-col">
              <div className="about-narrative reveal-card">
                {ABOUT_DETAILS.paragraphs.map((para) => (
                  <p key={para} className="about-paragraph">
                    {para}
                  </p>
                ))}
              </div>

              <div className="about-pillars-grid">
                {ABOUT_DETAILS.pillars.map((pillar, idx) => (
                  <div key={pillar.title} className="about-pillar-item reveal-card">
                    <span className="pillar-idx">0{idx + 1}</span>
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                    <p className="about-pillar-detail">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {PORTRAITS.length > 0 && (
              <div className="gallery-mosaic">
                {PORTRAITS.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className={`gallery-card gallery-card-${idx + 1} reveal-card`}
                  >
                    <button
                      type="button"
                      className="gallery-trigger"
                      onClick={() => onExpandImage(photo.src, photo.alt, PROFILE.name)}
                      aria-label={`View photo ${idx + 1} of ${PROFILE.name}`}
                    >
                      <span className="gallery-frame">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          referrerPolicy="no-referrer"
                          className="gallery-img"
                          style={{ objectPosition: photo.objectPosition }}
                        />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
