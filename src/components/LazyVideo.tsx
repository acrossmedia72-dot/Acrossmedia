"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "./Icons";

/**
 * Muted, looping video that only downloads when scrolled into view.
 * With prefers-reduced-motion it shows the poster and a play button instead of autoplaying.
 */
export function LazyVideo({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !inView || reduced) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  }, [inView, reduced]);

  return (
    <div className={`relative ${className}`}>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        src={inView ? src : undefined}
      />
      {reduced && !playing && (
        <button
          type="button"
          onClick={() => ref.current?.play().then(() => setPlaying(true))}
          className="absolute inset-0 grid place-items-center bg-ink/30"
          aria-label={`Play: ${label}`}
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-ink">
            <Play className="ml-1 h-6 w-6" />
          </span>
        </button>
      )}
    </div>
  );
}
