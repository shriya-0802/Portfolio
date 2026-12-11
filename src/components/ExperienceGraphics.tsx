import { useState } from 'react';
import type { ExperienceItem } from '../data/portfolio';

export function ExperienceGraphic({ experienceId }: { experienceId: ExperienceItem['id'] }) {
  if (experienceId === 'bourntec') {
    return <BourntecAviationDemo />;
  }
  if (experienceId === 'csm') {
    return <CsmRagDemo />;
  }
  return <IitVisionDemo />;
}

/**
 * Interactive Power BI Aviation Telemetry & Route Optimization Window
 */
function BourntecAviationDemo() {
  const [filter, setFilter] = useState<'all' | 'optimized'>('all');

  const routes = [
    {
      id: 'bbi-blr',
      d: 'M 54 114 Q 124 38 200 84',
      optimized: true,
      dur: '3.0s',
    },
    {
      id: 'bbi-del',
      d: 'M 54 114 Q 168 12 288 46',
      optimized: true,
      dur: '3.6s',
    },
    {
      id: 'del-bom',
      d: 'M 118 46 Q 204 110 288 46',
      optimized: false,
      dur: '3.3s',
    },
  ];

  const hubs = [
    { x: 54, y: 114, code: 'BBI', lx: 54, ly: 132 },
    { x: 118, y: 46, code: 'DEL', lx: 118, ly: 30 },
    { x: 200, y: 84, code: 'BLR', lx: 200, ly: 103 },
    { x: 288, y: 46, code: 'BOM', lx: 288, ly: 30 },
  ];

  const chartSeries =
    filter === 'optimized'
      ? [
          { label: 'BBI-BLR', before: 56, after: 94 },
          { label: 'BBI-DEL', before: 48, after: 88 },
          { label: 'Refresh', before: 52, after: 92 },
        ]
      : [
          { label: 'BBI-BLR', before: 56, after: 82 },
          { label: 'DEL-BOM', before: 50, after: 76 },
          { label: 'Refresh', before: 52, after: 88 },
        ];

  return (
    <div className="ui-window" aria-label="Interactive aviation Power BI demonstration">
      <div className="ui-window-bar">
        <span className="ui-live-indicator" aria-hidden="true" />
        <span className="ui-window-title">Power BI · Aviation GIS Live Control</span>
        <div className="mode-switch" role="group" aria-label="Filter aviation routes">
          <button
            type="button"
            className={filter === 'all' ? 'is-active' : ''}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            10+ Routes
          </button>
          <button
            type="button"
            className={filter === 'optimized' ? 'is-active' : ''}
            aria-pressed={filter === 'optimized'}
            onClick={() => setFilter('optimized')}
          >
            2 Optimized
          </button>
        </div>
      </div>

      <div className="ui-window-body">
        <div className="demo-kpi-row">
          <div className="demo-kpi">
            <span className="demo-kpi-val">-40%</span>
            <span className="demo-kpi-lbl">Report Refresh</span>
          </div>
          <div className="demo-kpi">
            <span className="demo-kpi-val">+30%</span>
            <span className="demo-kpi-lbl">DirectQuery Load</span>
          </div>
          <div className="demo-kpi">
            <span className="demo-kpi-val">{filter === 'optimized' ? '2 Routes' : '10+ Routes'}</span>
            <span className="demo-kpi-lbl">GIS Telemetry</span>
          </div>
        </div>

        <div className="demo-canvas-inset">
          <svg viewBox="0 0 340 146" className="schematic-svg" aria-hidden="true">
            <defs>
              <pattern id="gis-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="12" cy="12" r="0.9" fill="#cbd5e1" />
              </pattern>
            </defs>
            <rect width="340" height="146" rx="6" fill="url(#gis-dot-grid)" />

            {/* Stylized topographic radar rings */}
            <circle cx="170" cy="74" r="56" fill="none" stroke="rgba(37, 99, 235, 0.08)" strokeDasharray="3 5" />
            <circle cx="170" cy="74" r="96" fill="none" stroke="rgba(5, 150, 105, 0.08)" strokeDasharray="4 6" />

            {routes.map((r) => {
              const visible = filter === 'all' || r.optimized;
              return (
                <g key={r.id} style={{ opacity: visible ? 1 : 0.2, transition: 'opacity 0.25s ease' }}>
                  <path
                    d={r.d}
                    className={r.optimized ? 'schematic-arc is-accent' : 'schematic-arc is-teal'}
                  />
                  {visible && (
                    <polygon points="-5.5,-3.5 6.5,0 -5.5,3.5 -2.5,0" className="flight-chevron">
                      <animateMotion dur={r.dur} repeatCount="indefinite" rotate="auto" path={r.d} />
                    </polygon>
                  )}
                </g>
              );
            })}

            {hubs.map((hub) => (
              <g key={hub.code}>
                <circle cx={hub.x} cy={hub.y} r="9" className="hub-halo" />
                <circle cx={hub.x} cy={hub.y} r="3.6" className="schematic-node-dot" />
                <rect
                  x={hub.lx - 18}
                  y={hub.ly - 8}
                  width="36"
                  height="15"
                  rx="4"
                  className="hub-badge-bg"
                />
                <text x={hub.lx} y={hub.ly + 2.5} textAnchor="middle" className="hub-badge-text">
                  {hub.code}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="demo-bars">
          {chartSeries.map((row) => (
            <div key={row.label} className="demo-bar-row">
              <span>{row.label}</span>
              <div className="demo-bar-track">
                <div className="demo-bar-fill is-blue" style={{ width: `${row.after}%` }} />
              </div>
              <span className="demo-bar-num">{row.after}% gain</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Python ETL + LangChain RAG Workbench
 */
function CsmRagDemo() {
  const [mode, setMode] = useState<'baseline' | 'rag'>('rag');

  const docs = [
    { name: 'Workflow_SOP_04.pdf', score: 0.94, widthRag: 94, widthBase: 46 },
    { name: 'Reporting_ETL.py', score: 0.89, widthRag: 89, widthBase: 42 },
    { name: 'KPI_Definitions.sql', score: 0.86, widthRag: 86, widthBase: 38 },
  ];

  return (
    <div className="ui-window" aria-label="Interactive Python ETL and LangChain RAG demonstration">
      <div className="ui-window-bar">
        <span className="ui-live-indicator" aria-hidden="true" />
        <span className="ui-window-title">Python ETL &amp; LangChain RAG</span>
        <div className="mode-switch" role="group" aria-label="Compare retrieval latency">
          <button
            type="button"
            className={mode === 'baseline' ? 'is-active' : ''}
            aria-pressed={mode === 'baseline'}
            onClick={() => setMode('baseline')}
          >
            Standard
          </button>
          <button
            type="button"
            className={mode === 'rag' ? 'is-active' : ''}
            aria-pressed={mode === 'rag'}
            onClick={() => setMode('rag')}
          >
            RAG (-25%)
          </button>
        </div>
      </div>

      <div className="ui-window-body">
        <div className="demo-kpi-row">
          <div className="demo-kpi">
            <span className="demo-kpi-val">15+ hrs</span>
            <span className="demo-kpi-lbl">Saved / Week</span>
          </div>
          <div className="demo-kpi">
            <span className="demo-kpi-val">-50%</span>
            <span className="demo-kpi-lbl">BI Turnaround</span>
          </div>
          <div className="demo-kpi">
            <span className="demo-kpi-val">{mode === 'rag' ? '930 ms' : '1,240 ms'}</span>
            <span className="demo-kpi-lbl">LLM Latency</span>
          </div>
        </div>

        <div className="demo-canvas-inset">
          <svg viewBox="0 0 340 98" className="schematic-svg" aria-hidden="true">
            <path d="M 80 49 L 136 49" className="schematic-arc is-accent" />
            <path d="M 204 49 L 260 49" className="schematic-arc is-teal" />

            <circle r="3.6" className="flow-dot">
              <animateMotion dur={mode === 'rag' ? '1.3s' : '2.7s'} repeatCount="indefinite" path="M 80 49 L 136 49" />
            </circle>
            <circle r="3.6" className="flow-dot-teal">
              <animateMotion dur={mode === 'rag' ? '1.3s' : '2.7s'} begin="0.45s" repeatCount="indefinite" path="M 204 49 L 260 49" />
            </circle>

            <rect x="8" y="22" width="72" height="54" rx="7" className="schematic-node" />
            <text x="44" y="45" textAnchor="middle" className="schematic-label-bold">Python ETL</text>
            <text x="44" y="59" textAnchor="middle" className="schematic-caption">Auto-clean</text>

            <rect x="136" y="19" width="68" height="60" rx="7" className="schematic-node is-accent" />
            <text x="170" y="45" textAnchor="middle" className="schematic-label-bold">LangChain</text>
            <text x="170" y="59" textAnchor="middle" className="schematic-caption">
              {mode === 'rag' ? 'Top-K Index' : 'Full Scan'}
            </text>

            <rect x="260" y="22" width="72" height="54" rx="7" className="schematic-node is-teal" />
            <text x="296" y="45" textAnchor="middle" className="schematic-label-bold">Power BI</text>
            <text x="296" y="59" textAnchor="middle" className="schematic-caption">Live Sync</text>
          </svg>
        </div>

        <div className="rag-chunks-list">
          {docs.map((doc) => {
            const w = mode === 'rag' ? doc.widthRag : doc.widthBase;
            return (
              <div key={doc.name} className={`rag-chunk-row ${mode === 'rag' ? 'is-active' : ''}`}>
                <div className="rag-chunk-top">
                  <span className="rag-chunk-name">{doc.name}</span>
                  <span className="rag-chunk-score">
                    {mode === 'rag' ? `cosine ${doc.score.toFixed(2)}` : 'unindexed'}
                  </span>
                </div>
                <div className="rag-score-bar" aria-hidden="true">
                  <span style={{ width: `${w}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive IIT Bhubaneswar VISHLESHNAM Vision HUD & Graph Filter Demo
 */
function IitVisionDemo() {
  const [graphFilter, setGraphFilter] = useState(true);

  return (
    <div className="ui-window" aria-label="Interactive VISHLESHNAM computer vision demonstration">
      <div className="ui-window-bar">
        <span className="ui-live-indicator" aria-hidden="true" />
        <span className="ui-window-title">VISHLESHNAM · Multi-Sensor CV Lab</span>
        <div className="mode-switch" role="group" aria-label="Toggle graph-based false positive filter">
          <button
            type="button"
            className={!graphFilter ? 'is-active' : ''}
            aria-pressed={!graphFilter}
            onClick={() => setGraphFilter(false)}
          >
            Raw Frame
          </button>
          <button
            type="button"
            className={graphFilter ? 'is-active' : ''}
            aria-pressed={graphFilter}
            onClick={() => setGraphFilter(true)}
          >
            Graph Filter
          </button>
        </div>
      </div>

      <div className="ui-window-body">
        <div className="demo-kpi-row">
          <div className="demo-kpi">
            <span className="demo-kpi-val">92%</span>
            <span className="demo-kpi-lbl">LPR Accuracy</span>
          </div>
          <div className="demo-kpi">
            <span className="demo-kpi-val">{graphFilter ? '-30% FP' : 'Raw Feed'}</span>
            <span className="demo-kpi-lbl">False Positives</span>
          </div>
          <div className="demo-kpi">
            <span className="demo-kpi-val">10,000+</span>
            <span className="demo-kpi-lbl">Video Frames</span>
          </div>
        </div>

        <div className="demo-canvas-inset">
          <svg viewBox="0 0 340 152" className="schematic-svg" aria-hidden="true">
            <rect x="4" y="4" width="332" height="144" rx="8" fill="#f8faff" stroke="#cbd5e1" strokeWidth="1.2" />

            {/* Camera lens lane markers */}
            <path d="M 18 142 L 70 28 M 224 142 L 194 28" stroke="#e2e8f0" strokeWidth="1.1" strokeDasharray="4 4" />

            {/* Stylized vehicle silhouette */}
            <path
              d="M 48 92 Q 58 42 100 34 L 170 34 Q 212 42 222 92 L 222 120 L 48 120 Z"
              fill="#e2e8f0"
              stroke="#94a3b8"
              strokeWidth="1.4"
            />
            <rect x="68" y="42" width="134" height="28" rx="4" fill="#cbd5e1" />
            <rect x="56" y="78" width="26" height="15" rx="4" fill="#ffffff" stroke="#94a3b8" />
            <rect x="188" y="78" width="26" height="15" rx="4" fill="#ffffff" stroke="#94a3b8" />

            {/* False-positive reflection bbox */}
            <g style={{ opacity: graphFilter ? 0.2 : 0.96, transition: 'opacity 0.28s ease' }}>
              <rect
                x="52"
                y="74"
                width="34"
                height="23"
                rx="3"
                fill="none"
                stroke="#dc2626"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <text x="69" y="69" textAnchor="middle" className="cv-fp-tag">
                {graphFilter ? 'Suppressed' : 'FP 0.41'}
              </text>
            </g>

            {/* Locked plate OCR frame */}
            <rect x="96" y="82" width="78" height="24" rx="3.5" fill="#ffffff" stroke="#2563eb" strokeWidth="1.8" />
            <text x="135" y="98" textAnchor="middle" className="cv-plate-text">
              OD 02 AB 4192
            </text>
            <path
              d="M 91 88 L 91 77 L 102 77 M 168 77 L 179 77 L 179 88 M 91 100 L 91 111 L 102 111 M 168 111 L 179 111 L 179 100"
              fill="none"
              stroke="#059669"
              strokeWidth="2.1"
            />
            <rect x="99" y="117" width="72" height="16" rx="3" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="135" y="128" textAnchor="middle" className="cv-conf-tag">
              CONF 92%
            </text>

            {/* Continuous laser detection sweep */}
            <line x1="42" y1="24" x2="228" y2="24" className="cv-sweep-line" />

            {/* Right Graph Evaluation Topology Module */}
            <g transform="translate(238, 18)">
              <rect x="0" y="0" width="88" height="116" rx="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
              <text x="44" y="17" textAnchor="middle" className="schematic-caption">Graph Eval</text>
              <line x1="24" y1="42" x2="64" y2="42" stroke="#059669" strokeWidth="1.7" />
              <line x1="24" y1="42" x2="44" y2="80" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="3 2" />
              <line x1="64" y1="42" x2="44" y2="80" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="3 2" />

              <circle cx="24" cy="42" r="6.5" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.7" />
              <circle cx="64" cy="42" r="6.5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.7" />
              <circle
                cx="44"
                cy="80"
                r="6"
                fill={graphFilter ? '#f1f5f9' : '#fef2f2'}
                stroke={graphFilter ? '#94a3b8' : '#dc2626'}
                strokeWidth="1.5"
              />
              <text x="44" y="103" textAnchor="middle" className="schematic-mono">
                {graphFilter ? '-30% FP' : 'Unfiltered'}
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
