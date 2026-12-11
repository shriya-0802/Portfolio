import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { ShieldIcon, TerminalIcon } from './Icons';

interface ProjectMediaPanelProps {
  project: ProjectItem;
  onExpandImage?: (src: string, alt: string, caption?: string) => void;
}

export function ProjectMediaPanel({ project, onExpandImage }: ProjectMediaPanelProps) {
  const [view, setView] = useState<'flow' | 'diagram'>('flow');

  return (
    <div className="ui-window project-media-shell">
      <div className="ui-window-bar">
        <span className="ui-live-indicator" aria-hidden="true" />
        <span className="ui-window-title">
          {view === 'flow' ? 'Interactive Architecture Simulator' : 'System Design Blueprint'}
        </span>

        {project.media && (
          <div className="mode-switch" role="group" aria-label={`Switch diagram view for ${project.title}`}>
            <button
              type="button"
              className={view === 'flow' ? 'is-active' : ''}
              aria-pressed={view === 'flow'}
              onClick={() => setView('flow')}
            >
              Animated Flow
            </button>
            <button
              type="button"
              className={view === 'diagram' ? 'is-active' : ''}
              aria-pressed={view === 'diagram'}
              onClick={() => setView('diagram')}
            >
              System Design
            </button>
          </div>
        )}
      </div>

      {view === 'flow' && <AnimatedArchitectureDiagram projectId={project.id} />}

      {view === 'diagram' && project.media && (
        <figure className="media-diagram-figure">
          <div className="media-diagram-frame">
            <img
              src={project.media.diagramSrc}
              alt={project.media.diagramAlt}
              width={project.media.diagramWidth}
              height={project.media.diagramHeight}
              loading="lazy"
              className="media-diagram-img"
            />
            {onExpandImage && (
              <button
                type="button"
                className="expand-diagram-btn"
                onClick={() =>
                  onExpandImage(
                    project.media!.diagramSrc,
                    project.media!.diagramAlt,
                    project.media!.diagramCaption
                  )
                }
              >
                Enlarge Diagram
              </button>
            )}
          </div>
          <figcaption className="media-caption">{project.media.diagramCaption}</figcaption>
        </figure>
      )}
    </div>
  );
}

function AnimatedArchitectureDiagram({ projectId }: { projectId: ProjectItem['id'] }) {
  if (projectId === 'deploy-platform') {
    return <DeployExcalidrawFlow />;
  }
  if (projectId === 'cursor-cli') {
    return <CursorCliFlow />;
  }
  return <ResearchProxyFlow />;
}

const DEPLOY_LOG_LINES = [
  'POST :9000/project  {"gitURL":"github.com/shriya-0802/app"}',
  '[ecs-fargate] Pull ECR builder image & clone repository',
  '[redis-pubsub] Stream container stdout -> ws://socket-server',
  '[aws-s3] Sync dist/index.html, assets/*.js -> s3://builds-prod',
  '200 OK · Live preview active at *.localhost:8000 (<$0.01)',
];

function DeployExcalidrawFlow() {
  const [step, setStep] = useState<number>(-1);
  const [tracing, setTracing] = useState(false);

  useEffect(() => {
    if (!tracing) return;
    setStep(0);
    let current = 0;
    const id = window.setInterval(() => {
      current += 1;
      if (current > 4) {
        setTracing(false);
        setStep(-1);
        window.clearInterval(id);
      } else {
        setStep(current);
      }
    }, 700);
    return () => window.clearInterval(id);
  }, [tracing]);

  return (
    <div className="diagram-canvas-box">
      <div className="diagram-controls-row">
        <span className="diagram-hint">
          {tracing ? DEPLOY_LOG_LINES[step] : 'ECS Docker builds, Redis WebSocket logs & S3 reverse proxy'}
        </span>
        <button
          type="button"
          className="trace-btn"
          onClick={() => setTracing(true)}
          disabled={tracing}
        >
          {tracing ? 'Deploying…' : 'Simulate Deploy'}
        </button>
      </div>

      <svg
        viewBox="0 0 460 212"
        className="schematic-svg"
        role="img"
        aria-label="Deployment platform architecture showing API server port 9000, GitHub source, AWS ECS and ECR containers, Redis pub/sub to Socket server, and AWS S3 static assets"
      >
        <path d="M 112 40 L 190 40 L 190 92" className="schematic-line" />
        <path d="M 98 148 L 122 148 L 122 126 L 144 126" className="schematic-arc is-accent" />
        <path d="M 218 92 L 218 40 L 242 40" className="schematic-arc is-accent" />
        <path d="M 310 40 L 348 40 L 348 72" className="schematic-arc is-accent" />
        <path d="M 386 90 L 406 90 L 406 58" className="schematic-line" />
        <path d="M 236 144 L 320 144" className="schematic-arc is-teal" />

        <circle r="4" className="flow-dot">
          <animateMotion
            dur="2.7s"
            repeatCount="indefinite"
            path="M 98 148 L 122 148 L 122 126 L 218 126 L 218 40 L 348 40 L 348 90 L 406 90 L 406 58"
          />
        </circle>
        <circle r="3.6" className="flow-dot-teal">
          <animateMotion dur="2.1s" begin="0.8s" repeatCount="indefinite" path="M 190 92 L 190 144 L 320 144" />
        </circle>

        <g transform="translate(70, 40)">
          <rect x="-42" y="-18" width="84" height="36" rx="6" className={`schematic-node ${step === 1 ? 'is-step-active' : ''}`} />
          <text x="0" y="-1" textAnchor="middle" className="schematic-label-bold">GitHub</text>
          <text x="0" y="11" textAnchor="middle" className="schematic-caption">50+ Repos</text>
        </g>

        <g transform="translate(56, 148)">
          <rect x="-42" y="-22" width="84" height="44" rx="6" className={`schematic-node is-accent ${step === 0 ? 'is-step-active' : ''}`} />
          <text x="0" y="-3" textAnchor="middle" className="schematic-label-bold">API Server</text>
          <text x="0" y="11" textAnchor="middle" className="schematic-mono">:9000 · git url</text>
        </g>

        <g transform="translate(190, 126)">
          <rect x="-46" y="-34" width="92" height="68" rx="7" className={`schematic-node is-accent ${step === 1 ? 'is-step-active' : ''}`} />
          <text x="0" y="-12" textAnchor="middle" className="schematic-label-bold">AWS ECS / ECR</text>
          <text x="0" y="4" textAnchor="middle" className="schematic-caption">Docker Builders</text>
          <text x="0" y="20" textAnchor="middle" className="schematic-mono">npm build</text>
        </g>

        <g transform="translate(276, 40)">
          <rect x="-34" y="-18" width="68" height="36" rx="6" className={`schematic-node ${step === 2 ? 'is-step-active' : ''}`} />
          <text x="0" y="-1" textAnchor="middle" className="schematic-label-bold">Redis</text>
          <text x="0" y="11" textAnchor="middle" className="schematic-caption">Log Pub/Sub</text>
        </g>

        <g transform="translate(348, 90)">
          <rect x="-38" y="-18" width="76" height="36" rx="6" className={`schematic-node ${step === 2 ? 'is-step-active' : ''}`} />
          <text x="0" y="-1" textAnchor="middle" className="schematic-label-bold">Socket.IO</text>
          <text x="0" y="11" textAnchor="middle" className="schematic-caption">Live Stream</text>
        </g>

        <g transform="translate(406, 40)">
          <rect x="-38" y="-18" width="76" height="36" rx="6" className={`schematic-node ${step === 4 ? 'is-step-active' : ''}`} />
          <text x="0" y="-1" textAnchor="middle" className="schematic-label-bold">Client UI</text>
          <text x="0" y="11" textAnchor="middle" className="schematic-mono">:8000 Proxy</text>
        </g>

        <g transform="translate(374, 152)">
          <rect x="-54" y="-26" width="108" height="52" rx="7" className={`schematic-node is-teal ${step === 3 ? 'is-step-active' : ''}`} />
          <text x="0" y="-6" textAnchor="middle" className="schematic-label-bold">AWS S3</text>
          <text x="0" y="9" textAnchor="middle" className="schematic-mono">dist/ index.html</text>
        </g>
      </svg>

      {/* Synchronized live build terminal feed */}
      <div className="live-log-console" aria-live="polite">
        <div className="live-log-head">
          <TerminalIcon />
          <span>ecs-build-stream</span>
          <span className={`live-status-pill ${tracing ? 'is-running' : ''}`}>
            {tracing ? `STEP ${step + 1}/5` : 'READY'}
          </span>
        </div>
        <div className="live-log-lines">
          {DEPLOY_LOG_LINES.slice(0, tracing ? step + 1 : 3).map((line, i) => (
            <div key={line} className={`live-log-line ${tracing && i === step ? 'is-current' : ''}`}>
              <span className="log-ln">0{i + 1}</span>
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CursorCliFlow() {
  const [target, setTarget] = useState<'React' | 'Next.js' | 'Vite'>('React');

  const filesByTarget: Record<'React' | 'Next.js' | 'Vite', { file: string; role: string }[]> = {
    React: [
      { file: 'src/App.jsx', role: 'Router & Layout' },
      { file: 'src/components/Navbar.jsx', role: 'Responsive Nav' },
      { file: 'src/index.css', role: 'Design Tokens' },
    ],
    'Next.js': [
      { file: 'app/page.tsx', role: 'App Entry' },
      { file: 'app/layout.tsx', role: 'Root Shell' },
      { file: 'next.config.ts', role: 'Build Config' },
    ],
    Vite: [
      { file: 'index.html', role: 'Root Entry' },
      { file: 'vite.config.js', role: 'Bundler Config' },
      { file: 'src/main.jsx', role: 'DOM Mount' },
    ],
  };

  return (
    <div className="diagram-canvas-box">
      <div className="diagram-controls-row">
        <span className="diagram-hint">~70% boilerplate saved · Groq LLM synthesis</span>
        <div className="mode-switch" role="group" aria-label="Target frontend framework">
          {(['React', 'Next.js', 'Vite'] as const).map((fw) => (
            <button
              key={fw}
              type="button"
              className={target === fw ? 'is-active' : ''}
              aria-pressed={target === fw}
              onClick={() => setTarget(fw)}
            >
              {fw}
            </button>
          ))}
        </div>
      </div>

      <div className="cli-prompt-bar">
        <span className="cli-cmd">$ pnpm run dev</span>
        <span className="cli-arg">&quot;clean modern {target} ui, responsive&quot;</span>
      </div>

      <svg viewBox="0 0 460 156" className="schematic-svg" role="img" aria-label={`Node.js CLI generating ${target} project files`}>
        {[30, 78, 126].map((yPos, idx) => (
          <g key={yPos}>
            <path d={`M 146 78 C 200 78, 210 ${yPos}, 266 ${yPos}`} className="schematic-arc is-accent" />
            <circle r="3.6" className="flow-dot">
              <animateMotion
                dur="2s"
                begin={`${idx * 0.3}s`}
                repeatCount="indefinite"
                path={`M 146 78 C 200 78, 210 ${yPos}, 266 ${yPos}`}
              />
            </circle>
            <rect x="266" y={yPos - 16} width="182" height="32" rx="6" className="schematic-node" />
            <text x="357" y={yPos - 1} textAnchor="middle" className="schematic-mono">
              {filesByTarget[target][idx].file}
            </text>
            <text x="357" y={yPos + 10} textAnchor="middle" className="schematic-caption">
              {filesByTarget[target][idx].role}
            </text>
          </g>
        ))}

        <g transform="translate(82, 78)">
          <rect x="-64" y="-34" width="128" height="68" rx="7" className="schematic-node is-accent" />
          <text x="0" y="-10" textAnchor="middle" className="schematic-label-bold">Node.js CLI</text>
          <text x="0" y="6" textAnchor="middle" className="schematic-caption">Groq LLM Watcher</text>
          <text x="0" y="21" textAnchor="middle" className="schematic-mono">{target} Output</text>
        </g>
      </svg>

      <div className="demo-kpi-row">
        <div className="demo-kpi">
          <span className="demo-kpi-val">~70%</span>
          <span className="demo-kpi-lbl">Less Boilerplate</span>
        </div>
        <div className="demo-kpi">
          <span className="demo-kpi-val">5+ Teams</span>
          <span className="demo-kpi-lbl">48-Hr Hackathons</span>
        </div>
        <div className="demo-kpi">
          <span className="demo-kpi-val">{target}</span>
          <span className="demo-kpi-lbl">Scaffold Target</span>
        </div>
      </div>
    </div>
  );
}

function ResearchProxyFlow() {
  const [mode, setMode] = useState<'text' | 'image'>('image');

  return (
    <div className="diagram-canvas-box">
      <div className="diagram-controls-row">
        <span className="diagram-hint">Server-side API key security via Spring Boot</span>
        <div className="mode-switch" role="group" aria-label="Query input mode">
          <button
            type="button"
            className={mode === 'text' ? 'is-active' : ''}
            aria-pressed={mode === 'text'}
            onClick={() => setMode('text')}
          >
            Text
          </button>
          <button
            type="button"
            className={mode === 'image' ? 'is-active' : ''}
            aria-pressed={mode === 'image'}
            onClick={() => setMode('image')}
          >
            Image + Text
          </button>
        </div>
      </div>

      <svg viewBox="0 0 460 156" className="schematic-svg" role="img" aria-label="Chrome MV3 extension communicating through Spring Boot key vault to Gemini AI">
        <path d="M 110 62 Q 230 20 350 62" className="schematic-arc is-accent" />
        <path d="M 350 96 Q 230 138 110 96" className="schematic-arc is-teal" />

        <circle r="3.8" className="flow-dot">
          <animateMotion dur="2.3s" repeatCount="indefinite" path="M 110 62 Q 230 20 350 62" />
        </circle>
        <circle r="3.6" className="flow-dot-teal">
          <animateMotion dur="2.3s" begin="1.1s" repeatCount="indefinite" path="M 350 96 Q 230 138 110 96" />
        </circle>

        <g transform="translate(68, 79)">
          <rect x="-48" y="-30" width="96" height="60" rx="7" className="schematic-node" />
          <text x="0" y="-6" textAnchor="middle" className="schematic-label-bold">Chrome MV3</text>
          <text x="0" y="10" textAnchor="middle" className="schematic-caption">
            {mode === 'image' ? 'Image + Text' : 'Text Query'}
          </text>
        </g>

        <g transform="translate(230, 79)">
          <rect x="-54" y="-34" width="108" height="68" rx="7" className="schematic-node is-accent" />
          <text x="0" y="-10" textAnchor="middle" className="schematic-label-bold">Spring Boot</text>
          <text x="0" y="6" textAnchor="middle" className="schematic-caption">REST Proxy</text>
          <text x="0" y="21" textAnchor="middle" className="schematic-mono">Key Vault Isolated</text>
        </g>

        <g transform="translate(392, 79)">
          <rect x="-48" y="-30" width="96" height="60" rx="7" className="schematic-node is-teal" />
          <text x="0" y="-6" textAnchor="middle" className="schematic-label-bold">Gemini AI</text>
          <text x="0" y="10" textAnchor="middle" className="schematic-caption">Multimodal API</text>
        </g>
      </svg>

      <div className="cli-prompt-bar">
        <span className="vault-badge">
          <ShieldIcon />
          <span>GEMINI_API_KEY isolated</span>
        </span>
        <span className="cli-arg">
          {mode === 'image' ? 'POST /api/research { prompt, imageBase64 } · 200 OK' : 'POST /api/research { prompt } · 200 OK'}
        </span>
      </div>
    </div>
  );
}
