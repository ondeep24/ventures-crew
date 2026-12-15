import Image from "next/image";
import styles from "./NonStopFestival.module.css";

export function NonStopFestival() {
  return (
    <section
      id="non-stop"
      aria-labelledby="non-stop-title"
      className="scroll-mt-20 bg-[#14110e] text-[#f6ce69]"
    >
      <div className="mx-auto max-w-[100rem] px-4 pb-4 pt-5 sm:px-8 md:pb-8 md:pt-8 xl:px-12">
        <div className="grid border border-[#f6ce69] lg:grid-cols-[1.08fr_1fr]">
          <div className="flex min-w-0 flex-col justify-between lg:border-r lg:border-[#f6ce69]">
            <div className="flex flex-wrap justify-between gap-2 border-b border-[#f6ce69]/60 px-4 py-3 text-[10px] font-black uppercase tracking-[0.13em] sm:px-7">
              <span>Ventures Crew presents</span>
              <span>Vol. 01 / Festive season</span>
            </div>

            <div className="px-4 py-6 sm:px-7 sm:py-9 xl:px-10 xl:py-12">
              <h1 id="non-stop-title" className="font-black uppercase leading-[0.82] tracking-[-0.075em]">
                <span className={`${styles.headline} block text-[clamp(3.15rem,15vw,8rem)] lg:text-[clamp(4.6rem,8.6vw,9rem)]`}>Non Stop</span>
                <span className={`${styles.subtitle} editorial-copy mt-3 block text-[clamp(1.45rem,6.3vw,4.2rem)] italic leading-tight lg:text-[clamp(2rem,3.6vw,4rem)]`}>Music Festival</span>
              </h1>
              <p className="editorial-copy mt-3 text-lg text-[#f4efe6] sm:text-2xl">We’re going back home.</p>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] border-t border-[#f6ce69] bg-[#f6ce69] text-[#14110e]">
              <p className="flex flex-col justify-center px-4 py-3 sm:px-7">
                <span className="text-[clamp(1rem,4.3vw,2.5rem)] font-black uppercase leading-tight tracking-[-0.04em] lg:text-[clamp(1.45rem,2.5vw,2.5rem)]">
                  <time dateTime="2026-12-22">22 Dec</time> – <time dateTime="2027-01-01">01 Jan</time>
                </span>
                <span className="text-[10px] font-bold tracking-wide">2026–2027</span>
              </p>
              <a href="#non-stop-details" className={`${styles.action} flex min-h-14 items-center gap-2 border-l border-[#14110e] px-3 text-[10px] font-black uppercase tracking-wide transition-colors hover:bg-[#abc3af] focus-visible:bg-[#abc3af] focus-visible:outline-2 focus-visible:-outline-offset-4 sm:px-6 sm:text-xs`}>
                Festival details <span aria-hidden="true" className={`${styles.arrow} text-base`}>↘</span>
              </a>
            </div>
          </div>

          <figure className={`${styles.photo} relative min-h-0 overflow-hidden border-t border-[#f6ce69] lg:border-t-0`}>
            <div className="relative aspect-[1.85] bg-black lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src="/images/events/non-stop/on-the-mic.jpg"
                alt="A performer on the mic beside a DJ under stage lights at Hey Crew"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 47vw, 100vw"
                className={`${styles.coverPhoto} object-cover object-[50%_36%]`}
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 bg-[#14110e] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em]">
              From the Hey Crew archive
            </figcaption>
          </figure>
        </div>

        <div id="non-stop-details" className="mt-4 grid scroll-mt-24 gap-4 lg:grid-cols-[1.08fr_1fr]">
          <div className="flex flex-col items-start justify-center bg-[#abc3af] p-5 text-[#14110e] sm:p-8 xl:px-10">
            <h2 className="text-[clamp(2.1rem,7vw,4.8rem)] font-black uppercase leading-[0.88] tracking-[-0.06em]">
              Bring your people.
            </h2>
            <p className="editorial-copy mt-4 max-w-lg text-lg leading-snug sm:text-xl">
              We’re taking the first official edition back to our home venue. Come for the sounds you know by heart, the tracks you haven’t heard yet, and the people you want beside you on the dance floor.
            </p>
            <a href="#join" className={`${styles.action} mt-4 inline-flex min-h-11 items-center gap-2 font-bold underline decoration-current underline-offset-4 focus-visible:outline-2`}>
              Get festival updates <span aria-hidden="true" className={styles.arrow}>↘</span>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div data-reveal="image" className={`${styles.photo} overflow-hidden`}>
              <Image
                src="/images/events/non-stop/on-the-dancefloor.jpg"
                alt="A guest smiling on the dance floor at Hey Crew"
                width={2048}
                height={1365}
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="aspect-[4/3] h-full w-full object-cover object-[62%_center]"
              />
            </div>
            <div data-reveal="image" className={`${styles.photo} overflow-hidden`}>
              <Image
                src="/images/events/non-stop/at-the-decks.jpg"
                alt="A DJ performing at the outdoor Hey Crew booth"
                width={2048}
                height={1365}
                sizes="(min-width: 1024px) 24vw, 50vw"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
