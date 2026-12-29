'use client';
import { useEffect, useRef } from 'react';
import { isLite, isScrolling } from './lite';

// Home hero art: three ID cards flip in place, STUDENT (campus card) on one side and the same person PLACED (corporate card) on the other.
// Each side is painted once at the screen's full resolution and turned by the graphics chip, so it stays sharp and nothing is redrawn while it moves.
type G = CanvasRenderingContext2D;
const rand = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }; // same barcode on every load
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => { const t = clamp(x); return t < 0.5 ? 16 * t ** 5 : 1 - (2 - 2 * t) ** 5 / 2; };
const disc = (k: G, x: number, y: number, r: number) => { k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
const PEOPLE = [{ skin: '#b57a55', hair: '#1d1a2b', long: true, top: '#7765ec' }, { skin: '#8d5a3c', hair: '#17151f', long: false, top: '#ffd43b' }, { skin: '#c98f68', hair: '#2b2230', long: false, top: '#a294f9' }];
const LOOP = 8.4; // seconds: one flip to PLACED and one back

/** One side of a card, drawn on a 500 x 700 grid. */
function face(cv: HTMLCanvasElement, n: number, placed: boolean, font: string) {
  const k = cv.getContext('2d')!, p = PEOPLE[n]; k.scale(cv.width / 500, cv.height / 700);
  k.beginPath(); k.roundRect(2, 2, 496, 696, 44); k.clip(); k.fillStyle = '#ffffff'; k.fillRect(0, 0, 500, 700);
  k.fillStyle = placed ? '#4938b2' : '#d9d3ff'; k.fillRect(0, 0, 500, 330);
  // the photo
  k.save(); k.beginPath(); k.arc(250, 285, 150, 0, 7); k.fillStyle = placed ? '#ffd43b' : '#f3f0ff'; k.fill(); k.clip();
  if (p.long) { k.fillStyle = p.hair; k.beginPath(); k.roundRect(172, 180, 156, 200, 74); k.fill(); }
  k.fillStyle = placed ? '#221966' : p.top; k.beginPath(); k.roundRect(130, 356, 240, 160, 74); k.fill();
  k.fillStyle = p.skin; k.fillRect(224, 310, 52, 62); k.beginPath(); k.arc(250, 366, 26, 0, Math.PI); k.fill();
  if (placed) { // shirt and tie
    k.fillStyle = '#ffffff'; k.beginPath(); k.moveTo(212, 354); k.lineTo(250, 440); k.lineTo(288, 354); k.lineTo(274, 350); k.lineTo(250, 384); k.lineTo(226, 350); k.fill();
    k.fillStyle = '#7a69ee'; k.beginPath(); k.moveTo(240, 384); k.lineTo(260, 384); k.lineTo(264, 440); k.lineTo(236, 440); k.fill();
  } else { k.fillStyle = '#4a3489'; k.fillRect(170, 362, 20, 90); k.fillRect(310, 362, 20, 90); } // backpack straps
  k.fillStyle = 'rgb(30 10 40 / .16)'; k.fillRect(224, 318, 52, 14);
  k.fillStyle = p.skin; k.beginPath(); k.ellipse(250, 260, 56, 68, 0, 0, 7); k.fill();
  k.fillStyle = p.hair; k.beginPath();
  if (p.long) { k.moveTo(190, 270); k.bezierCurveTo(180, 160, 320, 160, 310, 270); k.bezierCurveTo(300, 226, 268, 220, 238, 212); k.bezierCurveTo(222, 236, 200, 240, 190, 270); }
  else { k.moveTo(192, 250); k.bezierCurveTo(176, 150, 324, 146, 308, 250); k.bezierCurveTo(302, 220, 290, 214, 250, 214); k.bezierCurveTo(212, 214, 200, 220, 192, 250); }
  k.fill();
  k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgb(30 10 40 / .07)'; k.fillRect(250, 100, 200, 400); k.restore(); // soft light from the left
  k.strokeStyle = '#ffffff'; k.lineWidth = 12; k.beginPath(); k.arc(250, 285, 152, 0, 7); k.stroke();
  if (placed) { k.fillStyle = '#ffffff'; disc(k, 362, 388, 46); k.fillStyle = '#4938b2'; disc(k, 362, 388, 37); k.strokeStyle = '#ffffff'; k.lineWidth = 11; k.lineJoin = 'round'; k.beginPath(); k.moveTo(345, 389); k.lineTo(358, 402); k.lineTo(380, 376); k.stroke(); }
  k.textAlign = 'center'; k.fillStyle = placed ? '#4938b2' : '#2a1f78'; k.font = `800 88px ${font}`; k.fillText(placed ? 'PLACED' : 'STUDENT', 250, 544, 440);
  k.fillStyle = '#6b6485'; k.font = `500 32px ${font}`; k.fillText(placed ? 'Corporate card' : 'Campus card', 250, 596, 420);
  k.fillStyle = '#2b2447'; for (let i = 0, x = 120; x < 376; i++) { const b = 3 + Math.floor(rand(i + n * 9) * 4) * 2; k.fillRect(x, 630, b, 38); x += b + 4 + Math.floor(rand(i + 0.5) * 3) * 2; }
}

/** The card's soft shadow, blurred once instead of on every frame. */
function shadow() {
  const e = document.createElement('canvas'); e.width = 700; e.height = 900;
  const k = e.getContext('2d')!; k.shadowColor = 'rgb(42 31 120 / .42)'; k.shadowBlur = 70; k.shadowOffsetX = 2000; k.fillRect(-1900, 100, 500, 700);
  return e;
}

export default function HeroCards() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const all = ref.current, host = all?.parentElement;
    if (!all || !host) return;
    const add = (tag: 'span' | 'canvas', css: string, into: HTMLElement) => { const e = document.createElement(tag); e.style.cssText = `position:absolute;display:block;max-width:none;${css}`; into.append(e); return e; };
    // [person, side, size, seconds late]; the centre card comes last, on top
    const cards = [[0, -1, 0.76, 0.22], [2, 1, 0.76, 0.44], [1, 0, 1, 0]].map(([n, side, z, late]) => {
      const box = add('span', 'opacity:0', all), shade = shadow(); shade.style.cssText = 'position:absolute;max-width:none;will-change:transform'; box.append(shade);
      const plate = add('span', 'inset:0;will-change:transform', box), sides = [0, 1].map(() => add('canvas', 'inset:0;width:100%;height:100%', plate) as HTMLCanvasElement);
      plate.className = 'plate';
      return { n, side, z, late, box, shade, plate, sides, dark: add('span', 'inset:.36% .5%;background:rgb(26 16 80);opacity:0', plate), wide: 0, last: '' };
    });

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let T = still ? 6 : 0, raf = 0, last = 0, laid = ''; // a still picture shows PLACED
    const pose = () => {
      const c = T % LOOP;
      for (const o of cards) {
        const yaw = Math.PI * (ease((c - 2.4 - o.late) / 1.4) + ease((c - 6.4 - o.late) / 1.4)), C = Math.cos(yaw), back = C < 0, Z = Math.sin(yaw) * (back ? -1 : 1), show = clamp((T - o.late) * 2), key = `${show} ${yaw}`;
        if (o.last === key) continue; o.last = key; // resting: nothing to do
        o.box.style.opacity = `${show}`; o.shade.style.transform = `scaleX(${Math.abs(C)})`;
        o.plate.style.transform = Math.abs(Z) < 0.001 ? 'none' : `perspective(${o.wide * 3.2}px) rotateY(${yaw - (back ? Math.PI : 0)}rad)`;
        o.sides[0].style.visibility = back ? 'hidden' : ''; o.sides[1].style.visibility = back ? '' : 'hidden'; o.dark.style.opacity = `${0.34 * Z * Z}`;
      }
    };
    const lay = () => {
      const w = host.clientWidth, h = host.clientHeight, dpr = Math.min(3, devicePixelRatio), narrow = innerWidth < 1024, font = getComputedStyle(host.querySelector('h1')!).fontFamily;
      const btns = host.querySelector<HTMLElement>(':scope > div')!, foot = btns.offsetTop + btns.offsetHeight, now = `${w} ${h} ${dpr} ${foot} ${document.fonts.status}`;
      if (laid === now) return; laid = now;
      // wide screens: the right side, from just past the headline to the page margin; narrow ones: under the buttons
      const snap = (x: number) => Math.round(x * dpr) / dpr, px = (x: number) => `${x}px`;
      const size = Math.max(0, narrow ? Math.min(h - 144 - foot, (w - 48) * 0.5) : 0.9 * Math.min(h - 150, w * 0.365)), cx = narrow ? w / 2 : w * 0.705, cy = narrow ? (foot + h - 84) / 2 : h / 2 + 24;
      for (const c of cards) {
        const H = snap(size * c.z), B = snap(H * 5 / 7); c.wide = B; c.last = '';
        Object.assign(c.box.style, { width: px(B), height: px(H), left: px(snap(cx + c.side * size * (narrow ? 0.66 : 0.47) - B / 2)), top: px(snap(cy - H / 2 - (c.side ? size * 0.05 : 0))) });
        Object.assign(c.shade.style, { left: px(-B * 0.2 + H * 0.06), top: px(-H / 7 + H * 0.09), width: px(B * 1.4), height: px(H * 9 / 7) });
        c.dark.style.borderRadius = px(B * 0.088);
        c.sides.forEach((e, i) => { e.width = Math.round(B * dpr); e.height = Math.round(H * dpr); face(e, c.n, i === 1, font); });
      }
      pose();
    };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (isLite() && (now - last < 30 || isScrolling())) return;
      T += Math.min(isLite() ? 0.1 : 1, (now - last) / 1000); last = now; // after a pause for scrolling the cards carry on where they were
      pose();
    };
    let live = true;
    document.fonts.ready.then(() => { if (live) lay(); }); // once more in the web font
    const ro = new ResizeObserver(lay); ro.observe(host); ro.observe(host.querySelector('h1')!);
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) { last = performance.now(); raf = requestAnimationFrame(tick); } });
    io.observe(host);
    return () => { live = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); all.replaceChildren(); };
  }, []);
  // a span: the hero's own div is its row of buttons
  return <span ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" />;
}
