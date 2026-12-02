import { useEffect, useRef, useState } from 'react';
import { Flake } from './Christmas.jsx';
import { goToTracking, isTrackPath, readTrackCode } from '../lib/navigation.js';

const KEY = 'tj-xmas-welcome-2026';

/** Shown once per visitor per day, never on top of a tracking link someone was sent. */
function shouldShow() {
  if (new URLSearchParams(window.location.search).get('festive') === 'on') return true;
  if (isTrackPath(window.location.pathname) || readTrackCode()) return false;
  try {
    return localStorage.getItem(KEY) !== new Date().toDateString();
  } catch {
    return true;
  }
}

function Tree() {
  const balls = [
    [92, 78, '#fe000b'], [124, 96, '#f5c451'], [74, 118, '#3b82f6'], [112, 132, '#fe000b'], [140, 150, '#ffffff'],
    [62, 160, '#f5c451'], [98, 172, '#ffffff'], [134, 188, '#3b82f6'], [52, 200, '#fe000b'], [84, 210, '#f5c451'], [150, 214, '#fe000b'],
  ];
  return (
    <svg viewBox="0 0 200 260" className="xmas-tree" aria-hidden="true">
      <defs>
        <linearGradient id="xt-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22a35a" />
          <stop offset="1" stopColor="#0f6b3a" />
        </linearGradient>
        <radialGradient id="xt-star">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset="1" stopColor="#f5c451" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="246" rx="78" ry="9" fill="#000" opacity=".25" />
      <rect x="88" y="218" width="24" height="26" rx="3" fill="#7a4a24" />
      <path d="M100 30 L150 108 H128 L170 172 H140 L184 226 H16 L60 172 H30 L72 108 H50 Z" fill="url(#xt-g)" />
      <path d="M100 30 L150 108 H128 L170 172 H140 L184 226 H100 Z" fill="#000" opacity=".12" />
      {/* garland */}
      <path d="M64 100 Q100 122 136 96 M48 160 Q104 186 156 150 M32 214 Q100 240 172 206" stroke="#f5c451" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="1 7" />
      {balls.map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="6.5" fill={c} className="xmas-tree__ball" style={{ animationDelay: `${(i * 0.31) % 2}s` }} />
      ))}
      <g className="xmas-tree__star">
        <circle cx="100" cy="26" r="22" fill="#f5c451" opacity=".25" />
        <path d="M100 6l6 14 15 1-11.5 10 3.5 15L100 38l-13 8 3.5-15L79 21l15-1z" fill="url(#xt-star)" stroke="#e0a82e" strokeWidth="1.5" />
      </g>
      {/* gift boxes */}
      <rect x="22" y="222" width="34" height="24" rx="3" fill="#fe000b" />
      <rect x="36" y="222" width="6" height="24" fill="#f5c451" />
      <rect x="146" y="226" width="30" height="20" rx="3" fill="#3544a1" />
      <rect x="158" y="226" width="6" height="20" fill="#fff" />
    </svg>
  );
}

export default function ChristmasWelcome() {
  const [open, setOpen] = useState(shouldShow);
  const [code, setCode] = useState('');
  const inputRef = useRef(null);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, new Date().toDateString());
    } catch {
      /* private mode */
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 400);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!code.trim()) return inputRef.current?.focus();
    close();
    goToTracking(code);
  };

  return (
    <div className="xmas-welcome" role="dialog" aria-modal="true" aria-labelledby="xmas-welcome-title" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="xmas-welcome__card">
        <button type="button" onClick={close} aria-label="Close" className="xmas-welcome__x">
          ×
        </button>

        <div className="xmas-welcome__art">
          <Flake size={22} className="absolute top-6 left-6 text-white/40 xmas-spin" />
          <Flake size={16} className="absolute right-8 bottom-24 text-white/30 xmas-spin" />
          <Flake size={14} className="absolute top-24 right-10 text-white/35 xmas-spin" />
          <Tree />
          <p className="xmas-welcome__script">Merry Christmas</p>
        </div>

        <div className="xmas-welcome__body">
          <span className="xmas-welcome__tag">
            <span className="size-2 rounded-full bg-[#22c55e]" /> Holiday season is here
          </span>
          <h2 id="xmas-welcome-title" className="mt-4 text-[28px] leading-[1.15] font-semibold sm:text-[34px]">
            Get your gifts there <span className="text-brand">safe &amp; faster</span> this Christmas
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed">
            Sending love home for the holidays? Ship with TheJordans and follow every parcel live on the map — from pickup right to the front door.
          </p>

          <ul className="mt-5 grid gap-2.5 text-[14.5px] text-navy">
            {['Live map tracking, updated in real time', 'Email updates the moment anything changes', 'Air, sea & road freight to 120+ countries'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                {t}
              </li>
            ))}
          </ul>

          <form onSubmit={submit} className="mt-6">
            <label htmlFor="xmas-track" className="text-[13px] font-semibold tracking-wide text-navy uppercase">
              Already shipping? Track your parcel
            </label>
            <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
              <input
                id="xmas-track"
                ref={inputRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. TJ-2026-K7Q4M2X"
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full min-w-0 shrink-0 rounded-md sm:flex-1 border border-line bg-mist px-4 text-[15px] text-navy outline-none focus:border-royal focus:bg-white"
              />
              <button type="submit" className="btn-cut justify-center !py-3">
                Track Parcel
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px]">
            <a href="/contact" onClick={close} className="font-semibold text-royal underline-offset-4 hover:underline">
              Book a holiday shipment →
            </a>
            <button type="button" onClick={close} className="text-body hover:text-navy">
              Continue to website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
