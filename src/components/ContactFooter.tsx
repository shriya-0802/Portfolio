import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, DownloadIcon } from './Icons';

interface ContactFooterProps {
  onOpenEmailModal: () => void;
}

export function ContactFooter({ onOpenEmailModal }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {}
  };

  return (
    <footer id="contact" className="site-footer section-block">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="section-index-tag footer-index-tag">06 // CONTACT &amp; RESUME</div>
            <h2 className="section-heading">Get in Touch</h2>
            <p className="section-lead">
              Open to Software Development Engineer, Software Programmer Analyst, Java Spring Boot, and Python / AWS roles. Based in Bengaluru, India.
            </p>
          </div>

          <div className="footer-cards">
            <div className="contact-box">
              <div>
                <div className="contact-box-label">Resume (PDF)</div>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-box-link"
                >
                  Shriya Mohanty — Resume 2026
                </a>
              </div>
              <a
                href={PROFILE.resumeUrl}
                download="Shriya-Mohanty-Resume.pdf"
                className="copy-btn resume-download-pill"
              >
                <DownloadIcon />
                <span>Download</span>
              </a>
            </div>

            <div className="contact-box">
              <div>
                <div className="contact-box-label">Email</div>
                <button
                  type="button"
                  onClick={onOpenEmailModal}
                  className="contact-box-link contact-box-trigger"
                >
                  {PROFILE.email}
                </button>
              </div>
              <div className="contact-box-actions">
                <button
                  type="button"
                  className="copy-btn"
                  onClick={onOpenEmailModal}
                >
                  <span>Compose</span>
                </button>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => void handleCopy(PROFILE.email, 'email')}
                >
                  {copiedField === 'email' ? <CheckIcon /> : <CopyIcon />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="contact-box">
              <div>
                <div className="contact-box-label">Phone</div>
                <a href={PROFILE.phoneHref} className="contact-box-link">
                  {PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => void handleCopy(PROFILE.phone, 'phone')}
              >
                {copiedField === 'phone' ? <CheckIcon /> : <CopyIcon />}
                <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="visually-hidden" aria-live="polite">
          {copiedField === 'email'
            ? 'Email address copied to clipboard.'
            : copiedField === 'phone'
              ? 'Phone number copied to clipboard.'
              : ''}
        </div>

        <div className="footer-bottom">
          <div className="footer-social-links">
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="footer-link">
              <span>LinkedIn</span>
              <ArrowUpRightIcon />
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="footer-link">
              <span>GitHub</span>
              <ArrowUpRightIcon />
            </a>
            <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className="footer-link">
              <span>LeetCode</span>
              <ArrowUpRightIcon />
            </a>
          </div>

          <div className="footer-copy">
            <span>© 2026 {PROFILE.name}</span>
            <a href="#hero" className="back-to-top">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
