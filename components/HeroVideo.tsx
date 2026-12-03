"use client";
import { useEffect, useRef, useState } from "react";

// Tries muted autoplay. If the browser blocks it, or the visitor prefers reduced motion,
// the poster stays up with a Play button. The sound toggle is always available once playing.
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => setPlaying(false));
  }, []);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    setMuted(false);
    v.currentTime = 0;
    v.play().catch(() => { v.muted = true; setMuted(true); v.play().catch(() => {}); });
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    if (muted) { v.currentTime = 0; v.muted = false; v.play().catch(() => {}); }
    else v.muted = true;
    setMuted(!muted);
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="A Seaside therapist talking about what therapy can feel like"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <button onClick={start} aria-label="Play video" className="group absolute inset-0 z-10 grid place-items-center">
          <span className="flex items-center gap-3 rounded-full bg-shell/90 py-3 pl-3 pr-5 text-sm font-medium text-ink shadow-lg backdrop-blur transition group-hover:bg-shell">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-shell">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            </span>
            Watch: what therapy can feel like
          </span>
        </button>
      )}
      {playing && (
        <button onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Mute"} className="absolute right-5 top-5 z-10 flex items-center gap-2 rounded-full bg-ink/60 px-3.5 py-2 text-xs font-medium text-shell backdrop-blur transition hover:bg-ink/80">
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
