'use client';
import { useState } from 'react';
import { Icon } from './ui';
import { tw } from './tw';

const OS = ['Windows', 'macOS', 'Linux'] as const;

/* ---------- Install walkthrough: one video frame, switched by OS ---------- */
export function InstallVideos() {
  const [os, setOs] = useState<(typeof OS)[number]>('Windows');
  return (
    <div>
      <div className={`inline-flex ${tw.seg}`} role="group" aria-label="Walkthrough for">
        {OS.map((o) => <button key={o} className={tw.segBtn} type="button" aria-pressed={os === o} onClick={() => setOs(o)}>{o}</button>)}
      </div>
      {/* shortcut: placeholder until the marketing team's walkthrough videos are ready; swap for a <video> or YouTube embed per OS */}
      <div className="mt-4 overflow-hidden rounded-[24px] bg-[radial-gradient(90%_120%_at_0%_0%,#DCD5FF_0%,transparent_55%),radial-gradient(80%_110%_at_100%_100%,#BFE3FF_0%,transparent_60%),linear-gradient(135deg,#EEF0FF,#F4F8FF)] p-3">
        <div className="relative flex aspect-video flex-col items-center justify-center gap-3 rounded-2xl bg-s1 shadow-[0_24px_48px_rgba(29,29,31,.10)]" role="img" aria-label={`Install walkthrough for ${os} (coming soon)`}>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-act text-white shadow-1 [&_svg]:h-6 [&_svg]:w-6"><Icon name="play" /></span>
          <span className="text-center">
            <span className="block font-head text-[17px] font-bold text-ink">Installing on {os}</span>
            <span className="block text-[13px] text-muted">2-minute walkthrough · coming soon</span>
          </span>
        </div>
      </div>
    </div>
  );
}
