import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, CloseIcon, CopyIcon, DownloadIcon } from './Icons';

interface EmailDialogProps {
  open: boolean;
  onClose: () => void;
}

const SUBJECT_PRESETS = [
  'Software Engineer Role — Shriya Mohanty',
  'Java Spring Boot / AWS Interview Opportunity',
  'Data & AI Engineering Opportunity',
];

export function EmailDialog({ open, onClose }: EmailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [subject, setSubject] = useState(SUBJECT_PRESETS[0]);
  const [message, setMessage] = useState(
    'Hi Shriya,\n\nI reviewed your portfolio and would like to connect regarding an engineering opportunity.'
  );
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | 'draft' | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleNativeClose);

    let cleanupOutside = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) closeDialog();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      cleanupOutside();
    };
  }, [closeDialog, onClose]);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const handleCopy = async (text: string, type: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => {
        setCopiedType((prev) => (prev === type ? null : prev));
      }, 2200);
    } catch {}
  };

  return (
    <dialog
      ref={dialogRef}
      className="case-study-dialog email-dialog"
      aria-labelledby="email-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {open && (
        <div className="dialog-shell">
          <div className="dialog-header">
            <div>
              <p className="section-eyebrow">Direct Contact</p>
              <h1 id="email-dialog-title" className="dialog-title">
                Contact {PROFILE.name}
              </h1>
              <p className="dialog-subtitle">
                {PROFILE.location} · Open to Software Development Engineer &amp; Analyst roles
              </p>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={closeDialog}
              aria-label="Close contact dialog"
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>

          <div className="dialog-body">
            <div className="contact-modal-channels">
              <div className="email-recipient-bar">
                <div>
                  <span className="contact-box-label">Email</span>
                  <div className="email-recipient-val">{PROFILE.email}</div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => void handleCopy(PROFILE.email, 'email')}
                >
                  {copiedType === 'email' ? <CheckIcon /> : <CopyIcon />}
                  <span>{copiedType === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="email-recipient-bar">
                <div>
                  <span className="contact-box-label">Phone</span>
                  <a href={PROFILE.phoneHref} className="email-recipient-val email-phone-link">
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => void handleCopy(PROFILE.phone, 'phone')}
                >
                  {copiedType === 'phone' ? <CheckIcon /> : <CopyIcon />}
                  <span>{copiedType === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="email-presets-row" aria-label="Subject presets">
              {SUBJECT_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset-chip ${subject === preset ? 'is-active' : ''}`}
                  onClick={() => setSubject(preset)}
                >
                  {preset}
                </button>
              ))}
            </div>

            <div className="email-field-group">
              <label htmlFor="email-subject-input" className="email-field-label">
                Subject
              </label>
              <input
                id="email-subject-input"
                type="text"
                className="email-text-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="email-field-group">
              <label htmlFor="email-message-input" className="email-field-label">
                Message
              </label>
              <textarea
                id="email-message-input"
                rows={4}
                className="email-textarea-input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="email-actions-row">
              <a
                href={gmailUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>Open in Gmail</span>
                <ArrowUpRightIcon />
              </a>
              <a href={mailtoUrl} className="btn-secondary">
                <span>Open Mail App</span>
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={() => void handleCopy(`To: ${PROFILE.email}\nSubject: ${subject}\n\n${message}`, 'draft')}
              >
                {copiedType === 'draft' ? <CheckIcon /> : <CopyIcon />}
                <span>{copiedType === 'draft' ? 'Copied Message' : 'Copy Message'}</span>
              </button>
            </div>

            <div className="contact-modal-footer">
              <a
                href={PROFILE.resumeUrl}
                download="Shriya-Mohanty-Resume.pdf"
                className="cert-verify-link"
              >
                <DownloadIcon />
                <span>Download Resume PDF</span>
              </a>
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
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
