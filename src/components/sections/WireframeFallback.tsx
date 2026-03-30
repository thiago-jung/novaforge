"use client";

export function WireframeFallback() {
  return (
    <svg
      viewBox="0 0 640 560"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <style>{`
          .wf-stroke { stroke: var(--color-cyan); fill: none; }
          .wf-dim    { stroke: var(--color-hull);  fill: none; }
          .wf-glow   { stroke: var(--color-cyan); fill: none; filter: url(#glow); }
          .wf-fill   { fill: var(--color-cyan); opacity: 0.06; stroke: none; }
          .wf-label  {
            font-family: var(--font-mono, 'JetBrains Mono', monospace);
            font-size: 9px;
            fill: var(--color-cyan);
            opacity: 0.7;
            letter-spacing: 0.1em;
          }
          .wf-dim-label {
            font-family: var(--font-mono, 'JetBrains Mono', monospace);
            font-size: 8px;
            fill: var(--color-secondary);
            opacity: 0.5;
            letter-spacing: 0.08em;
          }

          @keyframes wf-pulse {
            0%, 100% { opacity: 0.9; }
            50%       { opacity: 0.35; }
          }
          @keyframes wf-scan {
            0%   { transform: translateY(0px);   opacity: 0.6; }
            100% { transform: translateY(560px); opacity: 0; }
          }
          @keyframes wf-dash {
            to { stroke-dashoffset: -40; }
          }
          @keyframes wf-orbit {
            from { transform: rotate(0deg);   transform-origin: 430px 240px; }
            to   { transform: rotate(360deg); transform-origin: 430px 240px; }
          }
          @keyframes wf-orbit-rev {
            from { transform: rotate(0deg);   transform-origin: 430px 240px; }
            to   { transform: rotate(-360deg); transform-origin: 430px 240px; }
          }

          .wf-pulse  { animation: wf-pulse  2.8s ease-in-out infinite; }
          .wf-orbit  { animation: wf-orbit  18s linear infinite; }
          .wf-orbit-rev { animation: wf-orbit-rev 28s linear infinite; }
          .wf-dash   {
            stroke-dasharray: 6 4;
            animation: wf-dash 1.4s linear infinite;
          }
          .wf-scanline {
            animation: wf-scan 4s linear infinite;
          }
        `}</style>

        <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Background grid ── */}
      <g className="wf-dim" strokeWidth="0.4" opacity="0.35">
        {Array.from({ length: 17 }, (_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="560" />
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="640" y2={i * 40} />
        ))}
      </g>

      {/* ── Scan line ── */}
      <rect
        className="wf-scanline"
        x="0" y="-2" width="640" height="2"
        fill="var(--color-cyan)"
        opacity="0.18"
      />

      {/* ── Asteroid body (irregular polygon) ── */}
      <polygon
        className="wf-fill"
        points="320,80 390,100 440,160 450,240 420,310 360,350 290,345 240,300 220,230 245,155 290,100"
      />
      <polygon
        className="wf-glow"
        strokeWidth="1"
        points="320,80 390,100 440,160 450,240 420,310 360,350 290,345 240,300 220,230 245,155 290,100"
      />

      {/* Internal structure lines — asteroid wireframe detail */}
      <g className="wf-stroke" strokeWidth="0.6" opacity="0.5">
        <line x1="320" y1="80"  x2="340" y2="215" />
        <line x1="390" y1="100" x2="340" y2="215" />
        <line x1="440" y1="160" x2="340" y2="215" />
        <line x1="450" y1="240" x2="340" y2="215" />
        <line x1="420" y1="310" x2="340" y2="215" />
        <line x1="360" y1="350" x2="340" y2="215" />
        <line x1="290" y1="345" x2="340" y2="215" />
        <line x1="240" y1="300" x2="340" y2="215" />
        <line x1="220" y1="230" x2="340" y2="215" />
        <line x1="245" y1="155" x2="340" y2="215" />
        <line x1="290" y1="100" x2="340" y2="215" />
      </g>

      {/* ── Centroid marker ── */}
      <circle cx="340" cy="215" r="3" className="wf-glow wf-pulse" strokeWidth="1.5" />
      <circle cx="340" cy="215" r="8" className="wf-stroke" strokeWidth="0.5" opacity="0.4" />

      {/* ── Orbital rings ── */}
      <ellipse
        cx="340" cy="215" rx="155" ry="48"
        className="wf-stroke wf-orbit"
        strokeWidth="0.7"
        opacity="0.4"
        strokeDasharray="4 6"
      />
      <ellipse
        cx="340" cy="215" rx="210" ry="68"
        className="wf-stroke wf-orbit-rev"
        strokeWidth="0.5"
        opacity="0.25"
        strokeDasharray="3 8"
      />

      {/* ── Dimension callouts ── */}
      {/* Width */}
      <g className="wf-dim" strokeWidth="0.6">
        <line x1="220" y1="375" x2="220" y2="360" />
        <line x1="450" y1="375" x2="450" y2="360" />
        <line x1="220" y1="370" x2="450" y2="370" className="wf-dash" />
        <line x1="220" y1="368" x2="220" y2="372" />
        <line x1="450" y1="368" x2="450" y2="372" />
      </g>
      <text x="335" y="388" className="wf-dim-label" textAnchor="middle">
        Ø 230.000 km  ±0.01 mm
      </text>

      {/* Height */}
      <g className="wf-dim" strokeWidth="0.6">
        <line x1="472" y1="80"  x2="458" y2="80" />
        <line x1="472" y1="350" x2="458" y2="350" />
        <line x1="466" y1="80"  x2="466" y2="350" className="wf-dash" />
      </g>
      <text
        x="490" y="220"
        className="wf-dim-label"
        textAnchor="middle"
        transform="rotate(90 490 220)"
      >
        H 270.000 km
      </text>

      {/* ── Target / forge point ── */}
      <g transform="translate(390,158)">
        <circle r="12" className="wf-stroke" strokeWidth="0.8" opacity="0.6" />
        <circle r="3"  className="wf-glow wf-pulse" strokeWidth="1.2" />
        <line x1="-18" y1="0" x2="-14" y2="0" className="wf-stroke" strokeWidth="0.8" />
        <line x1="14"  y1="0" x2="18"  y2="0" className="wf-stroke" strokeWidth="0.8" />
        <line x1="0" y1="-18" x2="0"  y2="-14" className="wf-stroke" strokeWidth="0.8" />
        <line x1="0" y1="14"  x2="0"  y2="18"  className="wf-stroke" strokeWidth="0.8" />
      </g>
      <text x="406" y="138" className="wf-label">FORGE PT</text>

      {/* ── Corner brackets HUD ── */}
      {/* Top-left */}
      <g className="wf-stroke" strokeWidth="1" opacity="0.6">
        <polyline points="20,20 20,44 44,44" />
      </g>
      {/* Top-right */}
      <g className="wf-stroke" strokeWidth="1" opacity="0.6">
        <polyline points="620,20 620,44 596,44" />
      </g>
      {/* Bottom-left */}
      <g className="wf-stroke" strokeWidth="1" opacity="0.6">
        <polyline points="20,540 20,516 44,516" />
      </g>
      {/* Bottom-right */}
      <g className="wf-stroke" strokeWidth="1" opacity="0.6">
        <polyline points="620,540 620,516 596,516" />
      </g>

      {/* ── System labels ── */}
      <text x="28" y="36"  className="wf-label">SYS.ACTIVE</text>
      <text x="28" y="530" className="wf-dim-label">RENDERING ENGINE</text>

      {/* Top-right readouts */}
      <text x="616" y="36"  className="wf-label" textAnchor="end">ANVIL-1</text>
      <text x="616" y="50"  className="wf-dim-label" textAnchor="end">NODE-003</text>

      {/* Bottom-right status */}
      <text x="616" y="520" className="wf-dim-label" textAnchor="end">LOADING 3D ENGINE…</text>
      <text x="616" y="533" className="wf-label wf-pulse" textAnchor="end">■ STANDBY</text>

      {/* ── Horizontal rule lines ── */}
      <line x1="0"   y1="60"  x2="100" y2="60"  className="wf-dim" strokeWidth="0.5" opacity="0.5" />
      <line x1="540" y1="60"  x2="640" y2="60"  className="wf-dim" strokeWidth="0.5" opacity="0.5" />
      <line x1="0"   y1="500" x2="100" y2="500" className="wf-dim" strokeWidth="0.5" opacity="0.5" />
      <line x1="540" y1="500" x2="640" y2="500" className="wf-dim" strokeWidth="0.5" opacity="0.5" />
    </svg>
  );
}
