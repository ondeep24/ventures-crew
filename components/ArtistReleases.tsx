import Image from "next/image";
import { artistReleases } from "@/lib/artist-releases";

export function ArtistReleases() {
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

      <div
        aria-label="Artist releases"
        className="release-carousel mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 pr-2 md:gap-5"
        role="region"
        tabIndex={0}
      >
        {artistReleases.map((release, index) => (
          <article
            key={`${release.artist}-${release.title}`}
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
              <a
                href={release.href}
                target="_blank"
                rel="noreferrer"
                className="group mt-5 inline-flex w-fit max-w-full flex-wrap items-center gap-2 border border-[var(--foreground)] px-2.5 py-3 text-[9px] font-black uppercase tracking-[0.08em] transition-colors hover:bg-[var(--foreground)] hover:text-white sm:gap-3 sm:px-4"
              >
                {release.linkLabel}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-2 text-[9px] font-black uppercase tracking-[0.14em] text-[var(--muted)]">
        Scroll to explore the releases <span aria-hidden="true">→</span>
      </p>
    </div>
  );
}
