/** Decorative: overlapping fuzzy membership functions over a signal trace. Illustrates the topic, carries no data. */
export default function ResearchVisual() {
  const tri = (a: number, b: number, c: number) => `M ${a} 220 L ${b} 60 L ${c} 220`;
  const signal = Array.from({ length: 60 }, (_, i) => `${i === 0 ? 'M' : 'L'} ${20 + i * 6.3} ${140 + Math.sin(i / 3.6) * 26 + Math.sin(i / 1.4) * 6}`).join(' ');
  return (
    <svg viewBox="0 0 400 260" className="research-visual" role="img" aria-label="Decorative graph of overlapping fuzzy membership functions over a sensor-like signal">
      <g className="rv-grid">{Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={20 + i * 47} x2={20 + i * 47} y1="30" y2="230" />)}{Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1="20" x2="396" y1={30 + i * 50} y2={30 + i * 50} />)}</g>
      <path d={tri(20, 90, 190)} className="rv-mf rv-mf-1" />
      <path d={tri(110, 210, 310)} className="rv-mf rv-mf-2" />
      <path d={tri(230, 330, 396)} className="rv-mf rv-mf-3" />
      <path d={signal} className="rv-signal" />
      {[[90, 60], [210, 60], [330, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="rv-node" />)}
    </svg>
  );
}
