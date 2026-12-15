import Image from "next/image";
import Link from "next/link";
import { getPublicRadioSessions } from "@/lib/radio/sessions";

export function Hero() {
  const latestSession = getPublicRadioSessions()[0];

  return (
    <section className="grid scroll-mt-24 border-b border-[var(--line)] lg:grid-cols-[1.25fr_.75fr]">
      <div className="group relative flex flex-col gap-9 overflow-hidden bg-[var(--dark)] px-6 py-12 text-white md:px-12 md:py-16">
        <div className="relative z-10 flex items-center justify-between gap-5" data-reveal="up">
          <span className="text-[11px] font-black uppercase tracking-[0.2em]">
            Culture · Music · Experiences
          </span>
          <Image
            src="/images/brand/vc-mark-outline.png"
            alt=""
            width={56}
            height={31}
            sizes="56px"
            className="brightness-0 invert"
          />
        </div>

        <h2 className="hero-type relative z-10 max-w-5xl text-[clamp(2.4rem,11.8vw,7.5rem)] font-black leading-[0.78] tracking-[-0.085em] lg:text-[clamp(4rem,7vw,7rem)]" data-reveal="up">
          THE IDEA
          <br />
          WAS NEVER
          <br />
          FOR THE CROWD.
        </h2>

        <p className="relative z-10 max-w-xl text-sm leading-relaxed md:text-base" data-reveal="up">
          Ventures Crew is an independent South African culture platform
          built around music, people, experiences and the stories that
          happen between them.
        </p>

        <div
          aria-hidden="true"
          className="hero-orbit absolute -bottom-32 -right-32 h-[45vw] w-[45vw] rounded-full bg-[var(--acid)] md:-bottom-20 md:-right-20 md:h-48 md:w-48"
        />
        <div
          aria-hidden="true"
          className="hero-orbit-ring absolute -bottom-[22vw] -right-[18vw] h-[58vw] w-[58vw] rounded-full border border-white/20 md:-bottom-40 md:-right-36 md:h-[25rem] md:w-[25rem]"
        />
      </div>

      <div className="flex flex-col justify-center gap-6 bg-[var(--acid)] px-6 py-10 md:px-12 md:py-16">
        <div className="border-b border-[var(--foreground)]/20 pb-5">
          <div className="text-[10px] font-black uppercase tracking-[0.16em]">
            New / Crew Radio
          </div>
          {latestSession && (
          <Link
              href={`/radio/${latestSession.slug}`}
            className="group mt-4 flex items-center gap-4"
            data-reveal="up"
            >
              <Image
                src={latestSession.artwork}
                alt={`Cover artwork for ${latestSession.id} by ${latestSession.artist}`}
                width={1254}
                height={1254}
                sizes="88px"
                className="h-[88px] w-[88px] shrink-0 object-cover transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="min-w-0">
                <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-[var(--muted)]">
                  {latestSession.id} / {latestSession.genre}
                </span>
                <span className="mt-2 block text-xl font-black leading-none tracking-[-0.05em]">
                  {latestSession.artist}
                </span>
                <span className="mt-2 block text-[10px] font-black uppercase tracking-[0.12em] underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
                  Play latest mix ↗
                </span>
              </span>
            </Link>
          )}
        </div>

        <Link
          href="/radio"
          className="inline-flex min-h-11 w-fit items-center gap-3 border border-[var(--foreground)] px-5 py-3 text-[11px] font-black uppercase tracking-[0.12em] transition-colors hover:bg-[var(--foreground)] hover:text-white"
        >
          Explore Crew Radio <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
