/** Static stand-in for the WebGL centerpiece: reduced-motion users, devices without WebGL and low-power devices. */
export default function HeroFallback() {
  const pts = (n: number, r: number, cx = 200, cy = 200, rot = -Math.PI / 2) =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(rot + (i * 2 * Math.PI) / n), cy + r * Math.sin(rot + (i * 2 * Math.PI) / n)] as const);
  const outer = pts(6, 150);
  const mid = pts(6, 92, 200, 200, 0);
  return (
    <svg viewBox="0 0 400 400" className="hero-fallback" role="img" aria-label="Decorative geometric lattice">
      <defs>
        <radialGradient id="hf-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#34e1ff" stopOpacity=".45" />
          <stop offset="1" stopColor="#34e1ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#hf-glow)" />
      <g className="hf-rings" fill="none">
        <ellipse cx="200" cy="200" rx="178" ry="60" className="hf-ring" />
        <ellipse cx="200" cy="200" rx="178" ry="60" className="hf-ring hf-ring-2" transform="rotate(60 200 200)" />
        <ellipse cx="200" cy="200" rx="178" ry="60" className="hf-ring hf-ring-3" transform="rotate(-60 200 200)" />
      </g>
      <g className="hf-lattice" fill="none">
        <polygon points={outer.map((p) => p.join(',')).join(' ')} />
        <polygon points={mid.map((p) => p.join(',')).join(' ')} />
        {outer.map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={mid[i][0]} y2={mid[i][1]} />)}
        {outer.map((p, i) => <line key={`c${i}`} x1={p[0]} y1={p[1]} x2="200" y2="200" className="hf-spoke" />)}
      </g>
      <polygon className="hf-core" points="200,160 236,200 200,240 164,200" />
    </svg>
  );
}
