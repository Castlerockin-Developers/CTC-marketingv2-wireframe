import type { ReactNode } from 'react';

// Things you meet on a first day at work, drawn in the material of the hero's ID cards (paper, plastic, soft shadow). Motion: .dk-* in app/globals.css, off for reduced motion.
const INK = '#1C1641', V = '#4938B2', D = '#33278F', L = '#A294F9', M = '#7765EC', P = '#CFC5FF';
const Svg = ({ id, children, box = '0 0 480 360' }: { id: string; children: ReactNode; box?: string }) => (
  <svg viewBox={box} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="!h-auto !w-full !overflow-visible">
    <defs><filter id={`${id}-s`} x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#2A1F78" floodOpacity=".2" /></filter></defs>{children}
  </svg>
);
const Lines = ({ x, y, w, gap = 16, c = '#E4DFF5' }: { x: number; y: number; w: number[]; gap?: number; c?: string }) => <>{w.map((k, i) => <rect key={i} x={x} y={y + i * gap} width={k} height="7" rx="3.5" fill={c} />)}</>;
const T = ({ children, ...p }: React.SVGProps<SVGTextElement>) => <text fontWeight="700" className="font-head" fill={INK} {...p}>{children}</text>;

/** Practice: a notebook question, answered in pencil. */
export function Notebook() {
  return <Svg id="nb">
    <g transform="rotate(-4 240 180)" filter="url(#nb-s)">
      <rect x="92" y="26" width="300" height="310" rx="14" fill={V} /><rect x="104" y="20" width="294" height="306" rx="12" fill="#fff" />
      {Array.from({ length: 9 }, (_, i) => <g key={i}><circle cx="122" cy={48 + i * 31} r="5" fill="#E7E1F7" /><path d={`M122 ${48 + i * 31}C88 ${38 + i * 31} 84 ${58 + i * 31} 104 ${56 + i * 31}`} stroke="#8F86B8" strokeWidth="4" /></g>)}
      <Lines x={150} y={52} w={[210, 176]} c="#CFC7F2" />
      {['A', 'B', 'C', 'D'].map((k, i) => <g key={k}>{k === 'C' && <rect className="dk-fade" x="142" y={106 + i * 50} width="228" height="42" rx="10" fill="#EDE9FF" />}<circle cx="164" cy={127 + i * 50} r="13" stroke="#B9AEEA" strokeWidth="2.5" /><T x="164" y={132 + i * 50} fontSize="14" textAnchor="middle" fill={D}>{k}</T><rect x="192" y={123 + i * 50} width={[112, 84, 132, 98][i]} height="8" rx="4" fill="#DDD6F6" /></g>)}
      <path className="dk-draw" pathLength="100" strokeDasharray="100" d="M326 226l12 12 26-32" stroke="#4938B2" strokeWidth="7" />
    </g>
    <g className="dk-pencil"><g transform="translate(352 206) rotate(-38)" filter="url(#nb-s)"><path d="M0 0L30 -13V13Z" fill="#EDE9FF" /><path d="M0 0L10 -4.500V4.500Z" fill={INK} /><rect x="30" y="-13" width="118" height="26" fill={M} /><rect x="30" y="-4" width="118" height="8" fill="#A294F9" /><rect x="148" y="-13" width="14" height="26" fill="#CFC9E3" /><rect x="162" y="-13" width="20" height="26" rx="6" fill={P} /></g></g>
  </Svg>;
}

/** Proctored test: a laptop with its camera on and the clock running. */
export function Laptop() {
  return <Svg id="lp">
    <g filter="url(#lp-s)">
      <rect x="66" y="26" width="348" height="236" rx="18" fill={INK} /><rect x="80" y="44" width="320" height="204" rx="6" fill="#fff" />
      <path d="M28 262H452L430 292A14 14 0 0 1 418 298H62A14 14 0 0 1 50 292Z" fill="#D9D3EE" /><path d="M28 262H452V268H28Z" fill="#F1EEFA" /><path d="M200 262H280L274 272H206Z" fill="#BDB4DE" />
    </g>
    <circle className="dk-blink" cx="240" cy="35" r="4" fill="#A294F9" />
    <rect x="80" y="44" width="320" height="34" rx="6" fill="#F3F0FF" /><T x="96" y="66" fontSize="13">Mock test</T>
    <g transform="translate(372 61)"><circle r="10" stroke="#D3CBF6" strokeWidth="4" /><circle className="dk-clock" r="10" stroke={V} strokeWidth="4" pathLength="100" strokeDasharray="100" transform="rotate(-90)" /></g>
    <Lines x={98} y={96} w={[170, 132]} c="#CFC7F2" />
    {[0, 1, 2].map((i) => <g key={i}><rect x="98" y={136 + i * 34} width="176" height="25" rx="7" fill={i === 1 ? '#EDE9FF' : '#fff'} stroke={i === 1 ? V : '#E1DBF7'} strokeWidth="2" /><circle cx="114" cy={148.5 + i * 34} r="5" fill={i === 1 ? V : '#E1DBF7'} /><rect x="128" y={145 + i * 34} width={[92, 118, 74][i]} height="7" rx="3.5" fill="#D3CBF2" /></g>)}
    <g><rect x="296" y="96" width="88" height="70" rx="9" fill={D} /><circle cx="340" cy="124" r="13" fill={P} /><path d="M316 166a24 21 0 0 1 48 0Z" fill={M} /><path className="dk-scan" d="M302 102H378" stroke="#A294F9" strokeWidth="2.500" /></g>
    <g fill="#E8E3FA">{Array.from({ length: 12 }, (_, i) => <rect key={i} x={296 + (i % 4) * 23} y={180 + Math.floor(i / 4) * 20} width="19" height="15" rx="4" fill={i < 5 ? L : undefined} />)}</g>
  </Svg>;
}

/** CTC Score: the report card, needle at 7.0, stamped. */
export function Report() {
  const at = (v: number, r: number) => { const a = Math.PI * (1 - v / 10); return `${(240 + r * Math.cos(a)).toFixed(1)} ${(206 - r * Math.sin(a)).toFixed(1)}`; };
  const arc = (a: number, b: number, c: string) => <path d={`M${at(a, 110)}A110 110 0 0 1 ${at(b, 110)}`} stroke={c} strokeWidth="26" strokeLinecap="butt" />;
  return <Svg id="rp">
    <g transform="rotate(3 240 180)"><g filter="url(#rp-s)"><rect x="82" y="20" width="316" height="316" rx="16" fill="#fff" /></g>
      <T x="106" y="56" fontSize="17">CTC Score</T><rect x="316" y="43" width="56" height="8" rx="4" fill="#E4DFF5" />
      {arc(0, 3.4, '#D9D3FF')}{arc(3.5, 6.9, '#CFC5FF')}{arc(7, 10, V)}
      {[0, 7, 10].map((v) => <T key={v} x={at(v, 142).split(' ')[0]} y={+at(v, 142).split(' ')[1] + (v % 10 ? 0 : 18)} fontSize="14" textAnchor="middle" fill={D}>{v}</T>)}
      <g transform="translate(240 206)"><g className="dk-needle"><path d="M-7 0L0 -92L7 0Z" fill={INK} /></g><circle r="13" fill={INK} /><circle r="5" fill={M} /></g>
      <T x="240" y="282" fontSize="56" textAnchor="middle" letterSpacing="-3">7.0</T><Lines x={170} y={302} w={[140]} />
    </g>
    <g className="dk-stamp"><g transform="translate(372 262) rotate(-14)"><rect x="-62" y="-26" width="124" height="52" rx="10" fill="#FFFFFF" stroke="#4938B2" strokeWidth="5" /><T y="10" fontSize="28" textAnchor="middle" fill="#4938B2" letterSpacing="1">READY</T></g></g>
  </Svg>;
}

/** Placed: the contract, being signed. */
export function Contract() {
  return <Svg id="ct">
    <g transform="rotate(5 240 180)" filter="url(#ct-s)"><rect x="118" y="24" width="270" height="312" rx="10" fill="#E3DCFF" /></g>
    <g transform="rotate(-3 240 180)"><g filter="url(#ct-s)"><rect x="98" y="18" width="278" height="318" rx="10" fill="#fff" /></g>
      <rect x="98" y="18" width="278" height="12" rx="5" fill={M} /><T x="124" y="74" fontSize="24">Your first job</T>
      <Lines x={124} y={96} w={[222, 206, 226, 168]} /><Lines x={124} y={172} w={[214, 186]} />
      <path d="M124 280H286" stroke="#BDB1F0" strokeWidth="2.500" strokeDasharray="1 7" />
      <path className="dk-draw" pathLength="100" strokeDasharray="100" d="M130 268C146 226 160 232 152 262C148 280 170 250 180 246C190 244 178 270 192 262C206 252 208 240 214 252C220 266 232 246 242 250C252 256 262 252 280 240" stroke={V} strokeWidth="5" />
      <Lines x={124} y={296} w={[84]} /><circle cx="336" cy="284" r="24" fill={V} /><path d="M325 285l8 8 15-17" stroke="#fff" strokeWidth="5" />
    </g>
    <g className="dk-pen"><g transform="translate(288 232) rotate(-48)" filter="url(#ct-s)"><path d="M0 0L34 -11V11Z" fill={M} /><path d="M0 0H26" stroke={INK} strokeWidth="2" /><rect x="34" y="-13" width="66" height="26" rx="4" fill={INK} /><rect x="96" y="-14" width="8" height="28" fill={M} /><rect x="104" y="-14" width="86" height="28" rx="10" fill={D} /><rect x="116" y="-20" width="58" height="6" rx="3" fill={M} /></g></g>
  </Svg>;
}

/** Closing: your desk, waiting; the lamp comes on. */
export function Desk() {
  return <Svg id="dk" box="0 0 760 420">
    <g filter="url(#dk-s)"><rect x="196" y="40" width="190" height="136" rx="10" fill="#fff" /><rect x="208" y="52" width="166" height="112" rx="4" fill="#DDD5FF" /><path d="M208 164V128C236 108 256 132 284 112S346 104 374 126V164Z" fill="#A294F9" /><path d="M291 52V164M208 108H374" stroke="#fff" strokeWidth="7" /></g>
    <path className="dk-lamp" d="M560 150L460 330H716L640 132Z" fill="#F3F0FF" />
    <g filter="url(#dk-s)"><path d="M610 326V214L560 120" stroke={INK} strokeWidth="10" /><circle cx="610" cy="214" r="10" fill={M} /><ellipse cx="610" cy="328" rx="48" ry="10" fill={INK} /><path d="M540 154L594 92A14 14 0 0 1 614 92L652 128Z" fill={V} transform="rotate(8 596 124)" /></g>
    <g filter="url(#dk-s)"><path d="M96 330L106 262H168L178 330Z" fill={P} /><rect x="98" y="254" width="78" height="16" rx="6" fill="#A294F9" /><g className="dk-leaf"><path d="M137 256C126 214 84 210 74 176C116 176 140 206 137 256Z" fill="#4938B2" /><path d="M137 256C140 200 176 184 200 150C212 196 186 234 137 256Z" fill="#5B48D0" /><path d="M137 256C120 208 124 166 140 128C160 170 158 214 137 256Z" fill="#7765EC" /></g></g>
    <g filter="url(#dk-s)"><path d="M250 270H470L486 332H234Z" fill={D} /><path d="M250 270H470L473 281H247Z" fill={V} /><text x="360" y="315" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff" className="font-head">Your name</text></g>
    <g className="dk-steam" stroke="#fff" strokeWidth="6"><path d="M512 262C504 248 520 240 512 224" /><path d="M532 262C524 246 540 238 532 220" /></g>
    <g filter="url(#dk-s)"><path d="M552 288H562A15 15 0 0 1 562 318H550" stroke={M} strokeWidth="9" /><path d="M496 274H552V320A12 12 0 0 1 540 332H508A12 12 0 0 1 496 320Z" fill={M} /></g>
    <rect x="0" y="330" width="760" height="22" rx="6" fill="#7765EC" /><rect x="0" y="330" width="760" height="8" rx="4" fill="#A294F9" /><path d="M56 352V420M704 352V420" stroke="#5B48D0" strokeWidth="18" strokeLinecap="butt" />
  </Svg>;
}
