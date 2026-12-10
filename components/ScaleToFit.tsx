'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Renders children at a fixed design width and scales them down to fit, like a screenshot of the real screen. */
export function ScaleToFit({ width, children }: { width: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ s: number; h?: number }>({ s: 1 });
  useEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const ro = new ResizeObserver(() => { const s = Math.min(1, o.clientWidth / width); setFit({ s, h: i.offsetHeight * s }); });
    ro.observe(o); ro.observe(i);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={outer} className="overflow-hidden [contain:inline-size]" style={{ height: fit.h }}>
      <div ref={inner} style={{ width, transform: `scale(${fit.s})`, transformOrigin: 'top left' }}>{children}</div>
    </div>
  );
}
