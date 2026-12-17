import React from "react";

export interface VideoHighlight {
  src: string;
  title: string;
  poster?: string;
}

interface VideoHighlightsProps {
  eyebrow: string;
  title: string;
  videos: VideoHighlight[];
  className?: string;
}

/** Muted inline clips keep the arena highlights autoplay-friendly on mobile. */
export default function VideoHighlights({
  eyebrow,
  title,
  videos,
  className = "",
}: VideoHighlightsProps) {
  return (
    <section className={`border-y border-[var(--border-light)] bg-[var(--bg-secondary)] py-16 md:py-20 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-8 text-center md:mb-10">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.28em] text-[var(--color-gold-primary)]">
            {eyebrow}
          </span>
          <h2 className="text-2xl font-black uppercase leading-tight tracking-wide text-[var(--text-primary)] sm:text-3xl md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {videos.map((video) => (
            <figure key={video.src} className="min-w-0 overflow-hidden border border-[var(--color-gold-primary)]/25 bg-[var(--bg-card)]">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={video.poster}
                aria-label={video.title}
                className="aspect-video w-full bg-black object-cover"
              >
                <source src={video.src} type="video/webm" />
              </video>
              <figcaption className="truncate px-2 py-2 text-center text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)] sm:px-3 sm:py-3 sm:text-xs">
                {video.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
