// Home hero art: three ID cards flip in place, STUDENT (campus card) on one side and the same person PLACED (corporate card) on the other.
// Plain markup with CSS motion (.idc in app/globals.css), so the cards are there with the first paint and need no script.
const rand = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }; // same barcode on every build
const PEOPLE = [{ skin: '#b57a55', hair: '#1d1a2b', long: true, top: '#7765ec' }, { skin: '#8d5a3c', hair: '#17151f', long: false, top: '#5b48d0' }, { skin: '#c98f68', hair: '#2b2230', long: false, top: '#a294f9' }];
const bars = (n: number) => { let d = ''; for (let i = 0, x = 120; x < 376; i++) { const b = 3 + Math.floor(rand(i + n * 9) * 4) * 2; d += `M${x} 630h${b}v38h-${b}z`; x += b + 4 + Math.floor(rand(i + 0.5) * 3) * 2; } return d; };

/** One side of a card, on a 500 x 700 grid. */
function Face({ n, placed }: { n: number; placed: boolean }) {
  const p = PEOPLE[n], id = `idc-${n}${placed ? 'p' : 's'}`;
  return (
    <span className="idc-f">
      <svg viewBox="0 0 500 700" className="block h-full w-full" fontFamily="var(--f-head)" textAnchor="middle">
        <path d="M0 0h500v330H0z" fill={placed ? '#4938b2' : '#7765ec'} />
        <clipPath id={id}><circle cx="250" cy="285" r="150" /></clipPath>
        <g clipPath={`url(#${id})`}>
          <circle cx="250" cy="285" r="150" fill={placed ? '#a294f9' : '#f3f0ff'} />
          {p.long && <rect x="172" y="180" width="156" height="200" rx="74" fill={p.hair} />}
          <rect x="130" y="356" width="240" height="160" rx="74" fill={placed ? '#221966' : p.top} />
          <path d="M224 310h52v56a26 26 0 0 1-52 0z" fill={p.skin} />
          {placed
            ? <><path d="M212 354l38 86 38-86-14-4-24 34-24-34z" fill="#fff" /><path d="M240 384h20l4 56h-28z" fill="#7a69ee" /></>
            : <path d="M170 362h20v90h-20zM310 362h20v90h-20z" fill="#4a3489" />}
          <path d="M224 318h52v14h-52z" fill="rgb(30 10 40 / .16)" />
          <ellipse cx="250" cy="260" rx="56" ry="68" fill={p.skin} />
          <path d={p.long ? 'M190 270C180 160 320 160 310 270C300 226 268 220 238 212C222 236 200 240 190 270' : 'M192 250C176 150 324 146 308 250C302 220 290 214 250 214C212 214 200 220 192 250'} fill={p.hair} />
          <path d="M250 100h200v400H250z" fill="rgb(30 10 40 / .07)" />
        </g>
        <circle cx="250" cy="285" r="152" fill="none" stroke="#fff" strokeWidth="12" />
        {placed && <><circle cx="362" cy="388" r="46" fill="#fff" /><circle cx="362" cy="388" r="37" fill="#4938b2" /><path d="M345 389l13 13 22-26" fill="none" stroke="#fff" strokeWidth="11" strokeLinejoin="round" /></>}
        <text x="250" y="542" fontSize="66" fontWeight="800" fill={placed ? '#4938b2' : '#2a1f78'}>{placed ? 'PLACED' : 'STUDENT'}</text>
        <text x="250" y="596" fontSize="32" fontWeight="500" fill="#6b6485">{placed ? 'Corporate card' : 'Campus card'}</text>
        <path d={bars(n)} fill="#2b2447" />
      </svg>
    </span>
  );
}

export default function HeroCards() {
  // [person, side, size, seconds late]; the centre card comes last, on top. A span: the hero's own div is its row of buttons.
  return (
    <span aria-hidden="true" className="idc">
      {[[0, -1, 0.76, 0.22], [2, 1, 0.76, 0.44], [1, 0, 1, 0]].map(([n, side, z, late]) => (
        <span key={n} className="idc-c" style={{ '--side': side, '--z': z, '--late': `${late}s` } as React.CSSProperties}>
          <span className="idc-s" />
          <span className="plate"><Face n={n} placed={false} /><Face n={n} placed /></span>
        </span>
      ))}
    </span>
  );
}
