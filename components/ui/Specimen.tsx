import type { ReactNode } from "react";
import type { Pattern } from "@/content/catalogue";

const rng = (seed: number) => {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
};
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const W = 240;
const H = 180;
const E = "var(--color-ember)";

/** Technical material reference drawings: one per category type. Stroke uses currentColor, accents use ember. */
const draw: Record<Pattern, () => ReactNode> = {
  stipple: () => {
    const r = rng(7);
    return range(190).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={0.6 + r() * (i % 9 === 0 ? 3.2 : 1.3)} fill={i % 23 === 0 ? E : "currentColor"} />);
  },
  hatch: () => (
    <>
      {range(34).map((i) => <line key={i} x1={i * 10 - 60} y1={H} x2={i * 10 + 40} y2={0} />)}
      <rect x="40" y="60" width="160" height="60" fill="var(--bg)" stroke="none" />
      <rect x="40" y="60" width="160" height="60" />
      {range(8).map((i) => <path key={i} d={`M${52 + i * 20} 60 l10 60`} stroke={E} />)}
    </>
  ),
  grain: () => range(15).map((i) => <path key={i} d={`M0 ${i * 12 + 6} C 60 ${i * 12 - 8 + (i % 3) * 6}, 120 ${i * 12 + 18}, 240 ${i * 12 + 4}`} stroke={i === 7 ? E : "currentColor"} />),
  waves: () => range(10).map((i) => <path key={i} d={`M0 ${i * 18 + 10} q 15 -12 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0`} stroke={i === 4 ? E : "currentColor"} />),
  grid: () => (
    <>
      {range(7).map((i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2={H} />)}
      {range(5).map((i) => <line key={`h${i}`} x1="0" y1={i * 40} x2={W} y2={i * 40} />)}
      <rect x="40" y="40" width="40" height="40" fill={E} stroke="none" />
      <rect x="120" y="80" width="40" height="40" fill="currentColor" opacity=".25" stroke="none" />
    </>
  ),
  planks: () => (
    <>
      {range(7).map((r) => range(3).map((c) => <rect key={`${r}${c}`} x={c * 90 - (r % 2) * 45 + 4} y={r * 26 + 3} width="86" height="22" stroke={r === 3 && c === 1 ? E : "currentColor"} />))}
    </>
  ),
  mullion: () => (
    <>
      <rect x="20" y="14" width="200" height="152" />
      {range(4).map((i) => <line key={`v${i}`} x1={70 + i * 50} y1="14" x2={70 + i * 50} y2="166" />)}
      <line x1="20" y1="90" x2="220" y2="90" />
      <path d="M30 80 L90 24 M120 160 L200 96" stroke={E} />
    </>
  ),
  pipes: () => (
    <>
      {[[60, 60, 40], [150, 66, 30], [96, 126, 36], [190, 128, 24]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} />
          <circle cx={x} cy={y} r={r - 6} stroke={i === 0 ? E : "currentColor"} />
        </g>
      ))}
    </>
  ),
  fitting: () => (
    <>
      <rect x="20" y="64" width="70" height="52" />
      <rect x="150" y="64" width="70" height="52" />
      <rect x="90" y="52" width="60" height="76" stroke={E} />
      {range(6).map((i) => <line key={i} x1={96 + i * 9} y1="52" x2={96 + i * 9} y2="128" />)}
      <circle cx="120" cy="90" r="14" />
    </>
  ),
  gear: () => (
    <>
      <circle cx="120" cy="90" r="46" />
      <circle cx="120" cy="90" r="16" stroke={E} />
      {range(16).map((i) => {
        const a = (i / 16) * Math.PI * 2;
        return <line key={i} x1={120 + Math.cos(a) * 46} y1={90 + Math.sin(a) * 46} x2={120 + Math.cos(a) * 62} y2={90 + Math.sin(a) * 62} />;
      })}
    </>
  ),
  cable: () => (
    <>
      <circle cx="120" cy="90" r="70" />
      <circle cx="120" cy="90" r="58" />
      {[[120, 64], [97, 104], [143, 104]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="22" />
          <circle cx={x} cy={y} r="11" fill={i === 0 ? E : "none"} stroke={i === 0 ? E : "currentColor"} />
        </g>
      ))}
    </>
  ),
  dots: () => range(5).map((r) => range(8).map((c) => <rect key={`${r}${c}`} x={14 + c * 28} y={14 + r * 32} width="16" height="22" rx="2" fill={(r + c) % 7 === 0 ? E : "none"} stroke={(r + c) % 7 === 0 ? E : "currentColor"} />)),
  radial: () => (
    <>
      <circle cx="120" cy="30" r="10" fill={E} stroke="none" />
      {range(11).map((i) => {
        const a = Math.PI / 2 + (i - 5) * 0.2;
        return <line key={i} x1={120 + Math.cos(a) * 18} y1={30 + Math.sin(a) * 18} x2={120 + Math.cos(a) * 160} y2={30 + Math.sin(a) * 160} />;
      })}
      <path d="M40 170 Q120 110 200 170" />
    </>
  ),
  bands: () => (
    <>
      {[28, 44, 18, 52, 34, 40, 24].map((h, i, a) => {
        const y = a.slice(0, i).reduce((s, v) => s + v, 0) * 0.62;
        return <rect key={i} x="20" y={y + 6} width="200" height={h * 0.62 - 3} fill={i === 3 ? E : "currentColor"} opacity={i === 3 ? 1 : 0.14 + (i % 3) * 0.16} stroke="none" />;
      })}
    </>
  ),
  hex: () => (
    <>
      {[[70, 70, 44], [150, 96, 36], [100, 142, 28]].map(([x, y, r], i) => {
        const pts = range(6).map((k) => `${x + Math.cos((k / 6) * Math.PI * 2) * r},${y + Math.sin((k / 6) * Math.PI * 2) * r}`).join(" ");
        return (
          <g key={i}>
            <polygon points={pts} stroke={i === 0 ? E : "currentColor"} />
            <circle cx={x} cy={y} r={r * 0.45} />
          </g>
        );
      })}
    </>
  ),
  arc: () => (
    <>
      <line x1="30" y1="150" x2="210" y2="150" />
      {range(14).map((i) => {
        const a = Math.PI + (i / 13) * Math.PI;
        return <line key={i} x1={120 + Math.cos(a) * 12} y1={110 + Math.sin(a) * 12} x2={120 + Math.cos(a) * (40 + (i % 3) * 22)} y2={110 + Math.sin(a) * (40 + (i % 3) * 22)} stroke={i % 4 === 0 ? E : "currentColor"} />;
      })}
      <circle cx="120" cy="110" r="6" fill={E} stroke="none" />
    </>
  ),
  scaffold: () => (
    <>
      {range(5).map((i) => <line key={`v${i}`} x1={30 + i * 45} y1="10" x2={30 + i * 45} y2="170" />)}
      {range(4).map((i) => <line key={`h${i}`} x1="30" y1={30 + i * 42} x2="210" y2={30 + i * 42} />)}
      {range(4).map((i) => <line key={`d${i}`} x1={30 + i * 45} y1={i % 2 ? 30 : 72} x2={75 + i * 45} y2={i % 2 ? 72 : 30} stroke={E} />)}
    </>
  ),
  hardhat: () => (
    <>
      <path d="M50 120 A70 70 0 0 1 190 120 Z" />
      <path d="M30 120 H210 V134 H30 Z" />
      <path d="M114 52 V120 M126 52 V120" stroke={E} />
      <path d="M80 100 A46 46 0 0 1 100 70" />
    </>
  ),
  chevron: () => range(12).map((i) => <path key={i} d={`M${-20 + i * 24} 180 L${40 + i * 24} 0 L${64 + i * 24} 0 L${4 + i * 24} 180 Z`} fill={i % 2 ? E : "none"} stroke={i % 2 ? "none" : "currentColor"} opacity={i % 2 ? 0.9 : 1} />),
  stitch: () => range(9).map((i) => <path key={i} d={`M12 ${i * 19 + 12} H228`} strokeDasharray={i % 3 === 1 ? "10 7" : "3 8"} stroke={i === 4 ? E : "currentColor"} />),
  vent: () => (
    <>
      <circle cx="120" cy="90" r="74" />
      <circle cx="120" cy="90" r="10" fill={E} stroke="none" />
      {range(6).map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return <path key={i} d={`M120 90 Q ${120 + Math.cos(a - 0.7) * 50} ${90 + Math.sin(a - 0.7) * 50} ${120 + Math.cos(a) * 70} ${90 + Math.sin(a) * 70}`} />;
      })}
    </>
  ),
  bubbles: () => {
    const r = rng(19);
    return range(26).map((i) => <circle key={i} cx={r() * W} cy={r() * H} r={4 + r() * 20} stroke={i % 9 === 0 ? E : "currentColor"} />);
  },
  ruled: () => (
    <>
      {range(9).map((i) => <line key={i} x1="10" y1={22 + i * 18} x2="230" y2={22 + i * 18} />)}
      <line x1="44" y1="0" x2="44" y2={H} stroke={E} />
    </>
  ),
  box: () => (
    <>
      <path d="M120 24 L200 62 L200 140 L120 176 L40 140 L40 62 Z" />
      <path d="M120 24 L120 100 L40 62 M120 100 L200 62" />
      <path d="M120 100 V176" />
      <path d="M80 44 L160 82" stroke={E} />
    </>
  ),
  cross: () => (
    <>
      {range(5).map((r) => range(7).map((c) => <path key={`${r}${c}`} d={`M${20 + c * 33 - 5} ${22 + r * 34} h10 M${20 + c * 33} ${22 + r * 34 - 5} v10`} stroke={(r + c) % 6 === 0 ? E : "currentColor"} />))}
    </>
  ),
};

export default function Specimen({ pattern, className = "" }: { pattern: Pattern; className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden className={`h-full w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="1">
      {draw[pattern]()}
    </svg>
  );
}
