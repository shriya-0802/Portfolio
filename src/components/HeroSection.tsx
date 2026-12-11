import { useEffect, useRef, useState } from 'react';
import { HERO_METRICS, PORTRAITS, PROFILE } from '../data/portfolio';
import { ArrowUpRightIcon, DownloadIcon, PauseIcon, PlayIcon } from './Icons';
import { LightFieldCanvas } from './LightFieldCanvas';

interface HeroSectionProps {
  onOpenEmailModal: () => void;
}

const STACK_TICKER = [
  'Java',
  'Spring Boot',
  'Python',
  'AWS ECS & Fargate',
  'Amazon S3 & ECR',
  'Docker',
  'Redis Pub/Sub',
  'React.js & Next.js',
  'LangChain RAG',
  'TensorFlow & Keras',
  'Power BI',
  'SQL & MySQL',
];

export function HeroSection({ onOpenEmailModal }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [motionPaused, setMotionPaused] = useState(false);
  const [counted, setCounted] = useState<number[]>(() =>
    HERO_METRICS.map((m) => m.target)
  );
  const cardRef = useRef<HTMLDivElement>(null);

  const primaryPortrait = PORTRAITS[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCounted(HERO_METRICS.map((m) => m.target * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setCounted(HERO_METRICS.map((m) => m.target));
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (motionPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({
      rx: Number((-ny * 4).toFixed(2)),
      ry: Number((nx * 5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="hero"
      className={`hero-section ${motionPaused ? 'is-motion-paused' : ''}`}
    >
      <LightFieldCanvas paused={motionPaused} />

      <div className="shell hero-layout">
        <div className="hero-content">
          <div className="hero-badge-row hero-enter-1">
            <span className="hero-role-badge">
              <span className="live-pulse-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </span>
          </div>

          <h1 className="hero-title hero-enter-2">
            <span>{PROFILE.name}</span>
            <span className="hero-subtitle-line">
              Software Programmer Analyst · Java Spring Boot · Python · AWS
            </span>
          </h1>

          <p className="hero-bio hero-enter-3">{PROFILE.summary}</p>

          <div className="hero-actions hero-enter-4">
            <a
              href={PROFILE.resumeUrl}
              download="Shriya-Mohanty-Resume.pdf"
              className="btn-primary"
            >
              <DownloadIcon />
              <span>Download Resume</span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <span>View Resume PDF</span>
              <ArrowUpRightIcon />
            </a>
            <button
              type="button"
              onClick={onOpenEmailModal}
              className="btn-secondary"
            >
              <span>Email Me</span>
            </button>
          </div>

          <div className="hero-profile-links hero-enter-4">
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="inline-profile-link">
              <span>LinkedIn</span>
              <ArrowUpRightIcon />
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="inline-profile-link">
              <span>GitHub</span>
              <ArrowUpRightIcon />
            </a>
            <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className="inline-profile-link">
              <span>LeetCode</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        <aside className="hero-stage-col hero-enter-3" aria-label="Candidate snapshot">
          <div
            ref={cardRef}
            className="candidate-gallery-card"
            onPointerMove={handleMove}
            onPointerLeave={resetTilt}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="candidate-photo-frame">
              {primaryPortrait ? (
                <img
                  src={primaryPortrait.src}
                  alt={primaryPortrait.alt}
                  width={primaryPortrait.width}
                  height={primaryPortrait.height}
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="hero-portrait-img"
                  style={{ objectPosition: primaryPortrait.objectPosition }}
                />
              ) : (
                <div className="portrait-placeholder" aria-hidden="true">
                  <span>SM</span>
                </div>
              )}
            </div>

            <div className="candidate-caption-bar">
              <div className="candidate-id-block">
                <span className="candidate-loc">{PROFILE.location}</span>
                <span className="candidate-edu">B.Tech CSE · VIT Chennai (8.23)</span>
              </div>

              <div className="eq-bars" aria-hidden="true" title="Active engineer availability">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="candidate-highlights-row">
              <span className="mini-stat-pill">AWS ECS &amp; S3</span>
              <span className="mini-stat-pill">Java Spring Boot</span>
              <span className="mini-stat-pill">92% CV / RAG</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Continuous Engineering Stack Ticker + Quiet Motion Control */}
      <div className="stack-ticker-band" aria-label="Core engineering technologies">
        <div className="stack-ticker-track">
          {[...STACK_TICKER, ...STACK_TICKER].map((tech, index) => (
            <span key={`${tech}-${index}`} className="stack-ticker-item">
              <span className="ticker-dot" aria-hidden="true" />
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <button
          type="button"
          className="ticker-motion-btn"
          onClick={() => setMotionPaused((prev) => !prev)}
          aria-pressed={motionPaused}
          title={motionPaused ? 'Resume ambient animations' : 'Pause ambient animations'}
        >
          {motionPaused ? <PlayIcon /> : <PauseIcon />}
          <span>{motionPaused ? 'Play Motion' : 'Pause Motion'}</span>
        </button>
      </div>

      <div className="shell">
        <div className="hero-metrics-bar">
          {HERO_METRICS.map((metric, idx) => {
            const val = counted[idx];
            const formatted =
              metric.target < 1
                ? `${metric.prefix}${val.toFixed(2)}`
                : `${metric.prefix}${Math.round(val)}${metric.suffix}`;
            const barWidth =
              idx === 0 ? '82%' : idx === 1 ? '94%' : idx === 2 ? '92%' : '86%';

            return (
              <div key={metric.label} className="metric-cell">
                <div className="metric-top-line">
                  <div className="metric-num">{formatted}</div>
                  <span className="metric-index-pill">0{idx + 1}</span>
                </div>
                <div className="metric-name">{metric.label}</div>
                <div className="metric-detail">{metric.detail}</div>
                <div className="metric-mini-bar" aria-hidden="true">
                  <span style={{ width: barWidth }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
