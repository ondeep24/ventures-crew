"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { artistReleases } from "@/lib/artist-releases";

export function ArtistReleases() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.84,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <div className="min-w-0 overflow-hidden px-6 py-20 md:px-12 md:py-24">
      <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[var(--muted)]">
        Latest from the artists
      </div>

      <h3 className="mt-6 text-[clamp(3.25rem,11vw,6.5rem)] font-black leading-[0.8] tracking-[-0.07em]">
        NEW MUSIC.<br />NEW STORIES.
      </h3>

      <p className="editorial-copy mt-8 max-w-xl text-lg leading-relaxed text-[var(--muted)] md:text-xl">
        Releases from the artists around Ventures Crew, with a little more about
        the music and a direct path to listen.
      </p>

      <div className="mt-8 flex items-center justify-between border-t border-[var(--line)] pt-4">
        <span className="text-[9px] font-black uppercase tracking-[0.14em] text-[var(--muted)]">
          Browse latest releases
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous releases"
            aria-controls="artist-release-list"
            onClick={() => moveCarousel(-1)}
            className="grid h-10 w-10 place-items-center border border-[var(--line)] transition-colors hover:bg-[var(--foreground)] hover:text-white"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next releases"
            aria-controls="artist-release-list"
            onClick={() => moveCarousel(1)}
            className="grid h-10 w-10 place-items-center border border-[var(--line)] transition-colors hover:bg-[var(--foreground)] hover:text-white"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        id="artist-release-list"
        aria-label="Artist releases"
        ref={carouselRef}
        className="release-carousel mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 pr-2 md:gap-5"
        role="region"
        tabIndex={0}
      >
        {artistReleases.map((release, index) => (
          <article
            key={`${release.artist}-${release.title}`}
            data-reveal="image"
            className="flex w-[88%] max-w-[36rem] shrink-0 snap-start overflow-hidden border border-[var(--line)] bg-[var(--cream)]"
          >
            {release.artwork ? (
              <div className="relative aspect-square w-[40%] shrink-0 self-start bg-[var(--cream)] sm:w-[42%]">
                <Image
                  src={release.artwork}
                  alt={release.artworkAlt ?? `${release.artist} — ${release.title} artwork`}
                  fill
                  sizes="(min-width: 768px) 20vw, 38vw"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="relative flex aspect-square w-[40%] shrink-0 flex-col justify-between overflow-hidden bg-[var(--acid)] p-4 sm:w-[42%] sm:p-6">
                <span className="text-[10px] font-black uppercase tracking-[0.14em]">0{index + 1}</span>
                <span className="break-words text-[clamp(1.5rem,4vw,3rem)] font-black leading-[0.84] tracking-[-0.07em]">
                  {release.title.toUpperCase()}.
                </span>
              </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
              <div>
                <div className="break-words text-[9px] font-black uppercase tracking-[0.1em] text-[var(--muted)] sm:text-[10px]">
                  {release.artist} / {release.format}
                </div>
                <h4 className="mt-4 break-words text-[clamp(1.35rem,3vw,2.5rem)] font-black leading-[0.9] tracking-[-0.06em]">
                  {release.title.toUpperCase()}.
                </h4>
                <p className="mt-4 text-[9px] font-black uppercase tracking-[0.14em] text-[var(--muted)]">
                  The release story
                </p>
                <p className="editorial-copy mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {release.story}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                {release.storyHref ? (
                  <Link
                    href={release.storyHref}
                    className="group inline-flex min-h-11 items-center gap-2 border-b border-[var(--foreground)] py-2 text-[9px] font-black uppercase tracking-[0.08em]"
                  >
                    Read the story
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
                  </Link>
                ) : null}
                <a
                  href={release.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 max-w-full flex-wrap items-center gap-2 border border-[var(--foreground)] px-2.5 py-3 text-[9px] font-black uppercase tracking-[0.08em] transition-colors hover:bg-[var(--foreground)] hover:text-white sm:gap-3 sm:px-4"
                >
                  {release.linkLabel}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-2 text-[9px] font-black uppercase tracking-[0.14em] text-[var(--muted)] md:hidden">
        Swipe to explore releases <span aria-hidden="true">→</span>
      </p>
    </div>
  );
}
