import type { ProjectRecord } from '../data/types';

/* Four diagrams, one per featured project. Each is an illustration of that project's documented model,
   not real data, and each has its own shape language so the chapters do not read as one template. */

function PayShieldVisual() {
  const cx = 210;
  const cy = 215;
  const R = 150;
  const arc = (from: number, to: number, r: number) => {
    const a0 = Math.PI * (1 - from);
    const a1 = Math.PI * (1 - to);
    const p = (a: number) => `${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}`;
    return `M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}`;
  };
  const ticks = Array.from({ length: 21 }, (_, i) => {
    const a = Math.PI * (1 - i / 20);
    const major = i % 5 === 0;
    const r1 = R + 12;
    const r2 = R + (major ? 26 : 19);
    return <line key={i} x1={cx + r1 * Math.cos(a)} y1={cy - r1 * Math.sin(a)} x2={cx + r2 * Math.cos(a)} y2={cy - r2 * Math.sin(a)} className={major ? 'tick major' : 'tick'} />;
  });
  const rules = [
    { label: 'HIGH AMOUNT', pts: 25 },
    { label: 'REPEATED ATTEMPTS', pts: 25 },
    { label: 'FIRST-TIME CUSTOMER', pts: 10 },
    { label: 'COUNTRY MISMATCH', pts: 20 },
  ];
  return (
    <svg viewBox="0 0 420 470" role="img" aria-label="Diagram: four fixed rules add points to a 0 to 100 score with Low, Medium and High bands." className="pv pv-payshield">
      <defs>
        <linearGradient id="ps-band" x1="0" x2="1">
          <stop offset="0" stopColor="#34e1ff" stopOpacity=".25" />
          <stop offset="1" stopColor="#34e1ff" stopOpacity=".95" />
        </linearGradient>
      </defs>
      {ticks}
      <path d={arc(0, 0.39, R)} className="band band-low" />
      <path d={arc(0.4, 0.69, R)} className="band band-mid" />
      <path d={arc(0.7, 1, R)} className="band band-high" />
      <text x={cx - R} y={cy + 28} className="vl">0</text>
      <text x={cx + R - 14} y={cy + 28} className="vl">100</text>
      <text x={cx} y={cy - R * 0.5} className="vl vl-mid" textAnchor="middle">SCORE</text>
      <text x={cx} y={cy - R * 0.5 + 24} className="vl vl-sub" textAnchor="middle">LOW · MEDIUM · HIGH</text>
      <g className="needle" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <line x1={cx} y1={cy} x2={cx - R + 18} y2={cy} />
        <circle cx={cx} cy={cy} r="7" />
      </g>
      {rules.map((r, i) => (
        <g key={r.label} transform={`translate(30 ${268 + i * 46})`} className="rule-row">
          <rect width="360" height="34" rx="2" className="rule-box" />
          <rect width={r.pts * 7.2} height="34" rx="2" className="rule-fill" />
          <text x="12" y="22" className="vl vl-rule">{r.label}</text>
          <text x="348" y="22" className="vl vl-pts" textAnchor="end">+{r.pts}</text>
        </g>
      ))}
    </svg>
  );
}

function CodeSentinelVisual() {
  const nodes = [
    { x: 210, y: 235, r: 22, kind: 'root' },
    { x: 108, y: 140, r: 12, kind: 'pin' },
    { x: 312, y: 128, r: 12, kind: 'hot' },
    { x: 340, y: 262, r: 12, kind: 'pin' },
    { x: 262, y: 366, r: 12, kind: 'skip' },
    { x: 130, y: 340, r: 12, kind: 'pin' },
    { x: 60, y: 246, r: 10, kind: 'skip' },
    { x: 196, y: 70, r: 10, kind: 'pin' },
    { x: 392, y: 190, r: 9, kind: 'pin' },
    { x: 370, y: 360, r: 9, kind: 'skip' },
  ];
  const edges: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [2, 7], [2, 8], [3, 8], [3, 9], [4, 9]];
  return (
    <svg viewBox="0 0 420 470" role="img" aria-label="Diagram: a dependency graph where pinned packages are checked, range-pinned packages are skipped, and one finding is prioritized by application context." className="pv pv-codesentinel">
      <g className="graph-rings">
        <circle cx="210" cy="235" r="90" />
        <circle cx="210" cy="235" r="150" />
        <circle cx="210" cy="235" r="205" />
      </g>
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} className={nodes[a].kind === 'root' && nodes[b].kind === 'hot' ? 'edge edge-hot' : 'edge'} />
      ))}
      {nodes.map((n, i) => (
        <g key={i} className={`node node-${n.kind}`}>
          {n.kind === 'hot' && <circle cx={n.x} cy={n.y} r={n.r + 12} className="halo" />}
          <circle cx={n.x} cy={n.y} r={n.r} />
          {n.kind === 'root' && <text x={n.x} y={n.y + 4} textAnchor="middle" className="vl vl-root">APP</text>}
        </g>
      ))}
      <g transform="translate(30 410)" className="legend">
        <circle cx="6" cy="6" r="5" className="lg-pin" /><text x="20" y="10" className="vl">PINNED · QUERIED</text>
        <circle cx="176" cy="6" r="5" className="lg-skip" /><text x="190" y="10" className="vl">RANGE · SKIPPED</text>
        <circle cx="6" cy="34" r="5" className="lg-hot" /><text x="20" y="38" className="vl">PRIORITIZED BY CONTEXT</text>
      </g>
    </svg>
  );
}

function ForensicsVisual() {
  const segs = [
    { t: 'http://', flag: 'NO HTTPS', x: 0, w: 76 },
    { t: 'paypa1', flag: 'TYPOSQUAT', x: 76, w: 76 },
    { t: '-secure-login', flag: 'KEYWORDS', x: 152, w: 150 },
    { t: '.tk', flag: 'RISKY TLD', x: 302, w: 36 },
  ];
  return (
    <svg viewBox="0 0 420 470" role="img" aria-label="Diagram: the example URL http://paypa1-secure-login.tk/account/verify split into segments, each flagged by a rule." className="pv pv-forensics">
      <g transform="translate(14 120)">
        <text x="0" y="-20" className="vl">URL UNDER ANALYSIS</text>
        <g className="url-line">
          {segs.map((s, i) => (
            <g key={s.t} className={`seg seg-${i}`} transform={`translate(${s.x} 0)`}>
              <rect y="0" width={s.w} height="44" />
              <text x={s.w / 2} y="28" textAnchor="middle" className="url-text">{s.t}</text>
            </g>
          ))}
          <g transform="translate(338 0)" className="seg seg-4">
            <rect width="68" height="44" />
            <text x="34" y="28" textAnchor="middle" className="url-text">/…</text>
          </g>
        </g>
        {segs.map((s, i) => (
          <g key={s.flag} className={`flag flag-${i}`}>
            <line x1={s.x + s.w / 2} y1="44" x2={s.x + s.w / 2} y2={80 + i * 44} />
            <circle cx={s.x + s.w / 2} cy="44" r="3" />
            <text x={s.x + s.w / 2 + 8} y={90 + i * 44} className="vl vl-flag">{s.flag}</text>
          </g>
        ))}
        <rect className="scan" x="0" y="-6" width="3" height="56" />
      </g>
      <g transform="translate(14 380)" className="verdict">
        <text x="0" y="0" className="vl">POINTS SUM · CAPPED AT 100</text>
        <text x="0" y="28" className="vl vl-verdict">EVERY FLAG KEEPS ITS REASON</text>
      </g>
      <path d="M0 24h420M0 446h420" className="scan-rule" />
    </svg>
  );
}

function ReliefDaoVisual() {
  const lanes = ['NGO', 'ADMIN', 'DONOR', 'VALIDATOR', 'DAO MEMBER'];
  const steps = [
    { lane: 0, x: 76, label: 'SUBMIT' },
    { lane: 1, x: 140, label: 'APPROVE' },
    { lane: 2, x: 206, label: 'DONATE' },
    { lane: 0, x: 262, label: 'PROOF' },
    { lane: 3, x: 322, label: 'REVIEW' },
    { lane: 4, x: 384, label: 'VOTE' },
  ];
  const y = (lane: number) => 70 + lane * 74;
  const path = steps.map((s, i) => `${i === 0 ? 'M' : 'L'} ${s.x} ${y(s.lane)}`).join(' ');
  return (
    <svg viewBox="0 0 420 470" role="img" aria-label="Diagram: relief workflow moving between five roles: NGO, admin, donor, validator and DAO member." className="pv pv-reliefdao">
      {lanes.map((l, i) => (
        <g key={l}>
          <line x1="0" x2="420" y1={y(i)} y2={y(i)} className="lane" />
          <text x="0" y={y(i) - 10} className="vl">{l}</text>
        </g>
      ))}
      <path d={path} className="flow" />
      <path d={path} className="flow flow-run" />
      {steps.map((s, i) => (
        <g key={s.label} className="step" transform={`translate(${s.x} ${y(s.lane)})`}>
          <rect x="-9" y="-9" width="18" height="18" transform="rotate(45)" />
          <text y="30" textAnchor="middle" className="vl vl-step">{s.label}</text>
          <text y="4" textAnchor="middle" className="vl vl-num">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

export function ProjectVisual({ project }: { project: ProjectRecord }) {
  switch (project.theme) {
    case 'payshield': return <PayShieldVisual />;
    case 'codesentinel': return <CodeSentinelVisual />;
    case 'forensics': return <ForensicsVisual />;
    case 'reliefdao': return <ReliefDaoVisual />;
    default: return null;
  }
}
