"use client";

import { useRef, useState } from "react";
import { VIDEOS } from "@/lib/videos";

// Click-to-play video card. Nothing but the poster image loads until the
// visitor presses play (preload="none"), so the videos cost no page speed.
export function VideoCard({ v }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    setPlaying(true);
    // Wait a tick so the controls are on before playback starts.
    requestAnimationFrame(() => ref.current?.play());
  };

  return (
    <figure className="flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-[20px] bg-blue">
        <video
          ref={ref}
          src={v.src}
          poster={v.poster}
          preload="none"
          playsInline
          controls={playing}
          className="h-full w-full object-cover"
          aria-label={v.title}
        />
        {!playing && (
          <button
            type="button"
            onClick={play}
            aria-label={`Play video: ${v.title}`}
            className="group absolute inset-0 grid place-items-center bg-blue/25 transition-colors duration-300 hover:bg-blue/15"
          >
            <span className="grid h-[clamp(3.5rem,6vw,5rem)] w-[clamp(3.5rem,6vw,5rem)] place-items-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-105">
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5.5v13l10.5-6.5L8 5.5z" fill="#0b143b" />
              </svg>
            </span>
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.75rem] font-semibold uppercase tracking-wide text-blue">
              {v.label}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="block font-[family-name:var(--font-display)] text-[1.02rem] font-bold text-blue">
          {v.title}
        </span>
        <span className="mt-1 block text-[0.85rem] text-ink-soft">{v.caption}</span>
      </figcaption>
    </figure>
  );
}

export default function VideoStories({
  eyebrow = "Watch",
  heading = "See it from a customer's side.",
  className = "bg-white",
}) {
  return (
    <section
      className={className}
      style={{ paddingTop: "clamp(4.5rem, 11vh, 9rem)", paddingBottom: "clamp(4.5rem, 11vh, 9rem)" }}
    >
      <div className="shell">
        <p className="eyebrow mb-5 text-ember">{eyebrow}</p>
        <h2 className="t-h2 max-w-[20ch] text-blue">{heading}</h2>
        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid gap-[clamp(1.5rem,2.5vw,2.5rem)] md:grid-cols-2">
          {VIDEOS.map((v) => (
            <VideoCard key={v.id} v={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
