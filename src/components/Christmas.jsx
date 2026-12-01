import { useEffect, useRef, useState } from 'react';
import './christmas.css';

/**
 * Holiday decorations. Shown automatically from 1 December to 6 January,
 * then the site goes back to normal by itself — no redeploy needed.
 * Preview any time with ?festive=on, hide with ?festive=off.
 */
export function isFestive(now = new Date()) {
  const flag = new URLSearchParams(window.location.search).get('festive');
  if (flag === 'on') return true;
  if (flag === 'off') return false;
  const m = now.getMonth();
  return m === 11 || (m === 0 && now.getDate() <= 6);
}

export const FESTIVE = typeof window !== 'undefined' && isFestive();

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ---------- gently falling snow (canvas, never blocks clicks) ---------- */
export function Snowfall() {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, raf, flakes;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const make = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 1 + Math.random() * 2.6,
      vy: 0.35 + Math.random() * 0.9,
      sway: Math.random() * Math.PI * 2,
      o: 0.45 + Math.random() * 0.5,
    });
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, w / 14));
      flakes = Array.from({ length: count }, () => make(true));
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.sway += 0.012;
        f.y += f.vy;
        f.x += Math.sin(f.sway) * 0.45;
        if (f.y > h + 10) Object.assign(f, make(false));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.o})`;
        ctx.shadowColor = 'rgba(20,36,135,0.35)';
        ctx.shadowBlur = 3;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };
    resize();
    tick();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);
  return <canvas ref={ref} className="xmas-snow" aria-hidden="true" />;
}

/* ---------- small snowflake glyph ---------- */
export function Flake({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
      <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3 10.2l3.4-.9L5.5 6M21 13.8l-3.4.9.9 3.3M3 13.8l3.4.9-.9 3.3M21 10.2l-3.4-.9.9-3.3" />
    </svg>
  );
}

/* ---------- festive announcement strip above the header ---------- */
export function HolidayBar() {
  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem('xmas-bar') === 'closed';
    } catch {
      return false;
    }
  });
  if (hidden) return null;
  const close = () => {
    setHidden(true);
    try {
      sessionStorage.setItem('xmas-bar', 'closed');
    } catch {
      /* private mode */
    }
  };
  return (
    <div className="xmas-bar" role="region" aria-label="Season's greetings">
      <div className="container-wide flex items-center justify-center gap-3 py-2.5 pr-10 text-center">
        <Flake size={15} className="hidden shrink-0 text-[#f5c451] sm:block xmas-spin" />
        <p className="text-[13.5px] leading-snug text-white sm:text-[14px]">
          <strong className="font-heading font-semibold text-[#f5c451]">Merry Christmas from TheJordans!</strong>{' '}
          <span className="text-white/90">Sending gifts home this season? Ship early and track every parcel in real time.</span>{' '}
          <a href="/track" className="font-semibold whitespace-nowrap text-white underline decoration-[#f5c451] underline-offset-4 hover:text-[#f5c451]">
            Track a parcel →
          </a>
        </p>
        <Flake size={15} className="hidden shrink-0 text-[#f5c451] sm:block xmas-spin" />
      </div>
      <button type="button" onClick={close} aria-label="Dismiss holiday message" className="xmas-bar__close">
        ×
      </button>
    </div>
  );
}

/* ---------- twinkling string of lights ---------- */
const BULB_COLORS = ['#fe000b', '#f5c451', '#1f9d55', '#3b82f6', '#f5c451'];
export function LightString({ className = '' }) {
  const n = 48;
  const step = 1440 / n;
  return (
    <div className={`xmas-lights ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 38" preserveAspectRatio="none" className="h-full w-full">
        <path d={`M0 6 ${Array.from({ length: n }, (_, i) => `Q${i * step + step / 2} 22 ${(i + 1) * step} 6`).join(' ')}`} stroke="#11194e" strokeOpacity=".55" strokeWidth="1.6" fill="none" />
      </svg>
      <div className="xmas-lights__row">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="xmas-bulb" style={{ '--c': BULB_COLORS[i % BULB_COLORS.length], '--d': `${(i * 0.37) % 2.2}s` }} />
        ))}
      </div>
    </div>
  );
}

/* ---------- santa hat that sits on the logo ---------- */
export function SantaHat({ className = '' }) {
  return (
    <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
      <path d="M8 40C12 20 26 6 44 8c6 1 10 6 12 14l-6 4c-2-6-6-9-10-8C30 20 26 30 24 40z" fill="#fe000b" />
      <path d="M44 8c6 1 10 6 12 14l-6 4c-1-4-3-7-6-8z" fill="#c4000a" />
      <circle cx="54" cy="26" r="6.5" fill="#fff" stroke="#e3e7ef" />
      <rect x="2" y="36" width="34" height="12" rx="6" fill="#fff" stroke="#e3e7ef" />
    </svg>
  );
}

/* ---------- greeting ribbon in the hero ---------- */
export function HeroGreeting() {
  return (
    <div className="xmas-ribbon">
      <Flake size={14} className="text-[#f5c451] xmas-spin" />
      <span>Season's Greetings &amp; Happy Holidays</span>
      <Flake size={14} className="text-[#f5c451] xmas-spin" />
    </div>
  );
}

/* ---------- hanging baubles in the hero corner ---------- */
export function Baubles() {
  const items = [
    { x: 18, len: 70, r: 15, c: '#fe000b', d: '0s' },
    { x: 58, len: 120, r: 19, c: '#f5c451', d: '.6s' },
    { x: 100, len: 50, r: 13, c: '#1f9d55', d: '1.1s' },
    { x: 138, len: 95, r: 16, c: '#ffffff', d: '.3s' },
  ];
  return (
    <div className="xmas-baubles" aria-hidden="true">
      {items.map((b, i) => (
        <span key={i} className="xmas-bauble" style={{ left: b.x, '--len': `${b.len}px`, '--r': `${b.r}px`, '--c': b.c, animationDelay: b.d }} />
      ))}
    </div>
  );
}

/* ---------- snow drift along the top of the footer ---------- */
export function SnowCap() {
  return (
    <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="xmas-snowcap" aria-hidden="true">
      <path
        d="M0 18c40-10 80 6 120 2s70-16 120-12 80 18 130 16 70-14 120-12 90 16 140 12 80-16 130-14 70 14 120 14 90-16 140-14 70 12 120 12 80-12 140-12 60 10 80 12L1440 28V40H0z"
        fill="#fff"
      />
    </svg>
  );
}
