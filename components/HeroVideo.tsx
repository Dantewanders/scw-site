"use client";
import { useEffect, useRef, useState } from "react";

// Autoplays muted (browser rule); poster shows instantly. Skips playback for reduced-motion / data-saver users.
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setPlay(!reduce && !saveData);
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !muted;
    if (muted) { v.currentTime = 0; v.play(); }
    setMuted(!muted);
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="A Seaside therapist talking about what therapy can feel like" className="absolute inset-0 h-full w-full object-cover" />
      {play && (
        <video ref={ref} className="absolute inset-0 h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" />
      )}
      {play && (
        <button onClick={toggleSound} aria-label={muted ? "Play with sound" : "Mute"} className="absolute right-5 top-5 z-10 flex items-center gap-2 rounded-full bg-ink/60 px-3.5 py-2 text-xs font-medium text-shell backdrop-blur transition hover:bg-ink/80">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
          </svg>
          {muted ? "Tap for sound" : "Mute"}
        </button>
      )}
    </>
  );
}
