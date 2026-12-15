import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";

const articleTitle = "A Love for Music, a Long Way to Go";
const articleDescription =
  "From Nkanyezini to UKZN’s Edgewood Campus, Dazzling Que and Nyamazane share the journeys behind Lide Ibanga.";

export const metadata: Metadata = {
  title: `${articleTitle} | Ventures Crew`,
  description: articleDescription,
  alternates: { canonical: "/release-desk/lide-ibanga" },
  openGraph: {
    title: `${articleTitle} | Ventures Crew`,
    description: articleDescription,
    type: "article",
    url: "https://www.venturescrew.com/release-desk/lide-ibanga",
  },
};

export default function LideIbangaStoryPage() {
  return (
    <>
      <Navigation />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"
      >
        <article>
          <header className="border-b border-[var(--line)] px-6 pb-10 pt-8 md:px-12 md:pb-16">
            <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--line)] py-3 text-[9px] font-black uppercase tracking-[0.16em] text-[var(--muted)]">
              <span>Ventures Crew / Release Desk / Issue 001</span>
            </div>

            <h1 className="mt-8 max-w-6xl text-[clamp(3.5rem,11vw,9.5rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">
              A LOVE FOR MUSIC, A LONG WAY TO GO.
            </h1>

            <p className="editorial-copy mt-8 max-w-3xl text-xl leading-relaxed text-[var(--muted)] md:text-2xl">
              Dazzling Que found a sense of belonging in music. Nyamazane spent
              three years looking for a producer to work with on campus. A
              mutual friend brought them together, and their time in the studio
              gave them “Lide Ibanga,” a song about finding the strength to keep
              going.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <figure className="group relative overflow-hidden bg-[var(--cream)]" data-reveal="image">
                <Image
                  src="/images/release-desk/lide-ibanga/dazzling-que.png"
                  alt="Portrait of Dazzling Que, music producer, DJ and songwriter"
                  width={1262}
                  height={1246}
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="aspect-[1.08] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  priority
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 text-white sm:p-6 sm:pt-20">
                  <span className="text-2xl font-black uppercase tracking-[-0.05em] sm:text-4xl">Dazzling Que</span>
                  <span className="text-[9px] font-black uppercase tracking-[0.14em]">Producer</span>
                </figcaption>
              </figure>
              <figure className="group relative overflow-hidden bg-[var(--foreground)]" data-reveal="image">
                <Image
                  src="/images/release-desk/lide-ibanga/nyamazane.png"
                  alt="Portrait of Nyamazane, vocalist and poet"
                  width={1216}
                  height={1294}
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="aspect-[1.08] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 text-white sm:p-6 sm:pt-20">
                  <span className="text-2xl font-black uppercase tracking-[-0.05em] sm:text-4xl">Nyamazane</span>
                  <span className="text-[9px] font-black uppercase tracking-[0.14em]">Singer</span>
                </figcaption>
              </figure>
            </div>
          </header>

          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-16 md:px-12 md:py-20">
            <aside className="h-fit border-t-4 border-[var(--foreground)] pt-4 md:sticky md:top-28">
              <p className="text-[10px] font-black uppercase tracking-[0.16em]">In this story</p>
              <nav aria-label="Story sections" className="mt-4 grid gap-2 text-sm font-bold">
                <a className="underline decoration-[var(--line)] underline-offset-4 hover:decoration-current" href="#the-place-music-gave-him">The place music gave him</a>
                <a className="underline decoration-[var(--line)] underline-offset-4 hover:decoration-current" href="#the-knock-at-the-door">The knock at the door</a>
                <a className="underline decoration-[var(--line)] underline-offset-4 hover:decoration-current" href="#why-nyamazane-is-proud">Why Nyamazane is proud</a>
                <a className="underline decoration-[var(--line)] underline-offset-4 hover:decoration-current" href="#when-the-future-feels-far">When the future feels far away</a>
              </nav>
              <Link href="/" className="mt-8 inline-flex min-h-11 items-center text-[9px] font-black uppercase tracking-[0.14em] text-[var(--muted)] hover:text-[var(--foreground)]">
                ← Back to Ventures Crew
              </Link>
            </aside>

            <div className="min-w-0 max-w-3xl space-y-12">
              <section id="the-place-music-gave-him" className="scroll-mt-28 space-y-5">
                <h2 className="border-b-2 border-[var(--foreground)] pb-3 text-3xl font-black uppercase leading-none tracking-[-0.055em] md:text-5xl">The place music gave him</h2>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  Dazzling Que is the name Sphephelo Dlamuka makes music under. A producer, DJ and songwriter from Nkanyezini, Lion Park, in Pietermaritzburg, he fell in love with music young. Before he had a studio or a finished song, it gave him somewhere to turn.
                </p>
                <blockquote className="border-l-4 border-[var(--orange)] py-2 pl-5 text-2xl font-black leading-tight tracking-[-0.04em] md:text-4xl">
                  “Growing up without a sense of belonging, music became the only thing that made me feel better.”
                  <cite className="mt-3 block text-[9px] font-black not-italic uppercase tracking-[0.14em] text-[var(--muted)]">— Dazzling Que</cite>
                </blockquote>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  He started writing songs in 2015 and began recording and producing in 2019. The artists he names as influences tell you what he values: Black Motion, Caiiro, DJ Kent and Zakes Bantwini. He’s drawn to house music that leaves room for feeling. He wants his own work to give someone else what music gave him: “Today, I make music for the same reason… to heal others.”
                </p>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  There are four years between the first songs Que wrote and the year he started recording. It’s easy to skim past that gap when the finished track is one tap away. For an emerging artist, it can mean having songs on paper but no room to record them, or knowing you have something to say without knowing who can help you get it heard. Que says finding studios, resources and people to work with is still a challenge. It didn’t end when he started releasing music.
                </p>
              </section>

              <section id="the-knock-at-the-door" className="scroll-mt-28 space-y-5">
                <h2 className="border-b-2 border-[var(--foreground)] pb-3 text-3xl font-black uppercase leading-none tracking-[-0.055em] md:text-5xl">The knock at the door</h2>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  If you’ve ever spent exam season trying to make time for the thing you really wanted to do, you’ll recognise what happened next.
                </p>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  Que and Nyamazane were both in their final year studying teaching at UKZN’s Edgewood Campus. They’d been at the same university without knowing each other. Nyamazane had spent three years looking for a producer there. Then Aseza, a mutual friend who lived in the same student accommodation as Que, brought him to Que’s room unannounced.
                </p>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  Nyamazane told him he could sing, that he did poetry, and that he wanted them to work together. They exchanged numbers. With exams on, that was as far as it went for a while.
                </p>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  When Que had two new beats, he sent Nyamazane the first one on WhatsApp. At their session, Nyamazane asked for a pitch change so he could sing the way he wanted. It would take time to go back into the project and move the sounds, so he asked Que to play the other beat. He started writing and singing to it there. That became <strong>“Lide Ibanga.”</strong>
                </p>
              </section>

              <section id="why-nyamazane-is-proud" className="scroll-mt-28 space-y-5">
                <h2 className="border-b-2 border-[var(--foreground)] pb-3 text-3xl font-black uppercase leading-none tracking-[-0.055em] md:text-5xl">Why Nyamazane is proud of it</h2>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  Nyamazane had also been writing since 2015. When he talks about those years, he remembers having no studio, no resources and no network. He remembers feeling like he didn’t belong. When he hears the record now, he remembers that they kept going.
                </p>
                <blockquote className="border-l-4 border-[var(--orange)] py-2 pl-5 text-2xl font-black leading-tight tracking-[-0.04em] md:text-4xl">
                  “That&apos;s why I&apos;m proud. Because we didn&apos;t quit.”
                  <cite className="mt-3 block text-[9px] font-black not-italic uppercase tracking-[0.14em] text-[var(--muted)]">— Nyamazane</cite>
                </blockquote>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  It’s worth sitting with that answer. So many artists know what it’s like to have the will to make something and still need a room, enough time, or one person willing to hear them out. Que had beats. Nyamazane had words. Even at the same university, they needed someone to make the introduction. Aseza couldn’t do the work for them, but he could knock on a door with Nyamazane. What happened next was theirs to make.
                </p>
              </section>

              <section id="when-the-future-feels-far" className="scroll-mt-28 space-y-5">
                <h2 className="border-b-2 border-[var(--foreground)] pb-3 text-3xl font-black uppercase leading-none tracking-[-0.055em] md:text-5xl">When the future feels far away</h2>
                <blockquote lang="zu" className="border-y border-[var(--line)] py-6 font-serif text-2xl leading-relaxed md:text-3xl">
                  Lide ilanga, likude ikusasa,<br />
                  njalo njalo wena uhlezi ukhalaza, uhlezi ubabaza.<br />
                  sukuma ntanga akusizi ukukhala,<br />
                  ukuzimisela no kuphokophela okuphetha ngokuphumelela
                </blockquote>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  The day is long and the future feels far off. Then comes the line that cuts through: <strong>“sukuma ntanga.”</strong> Get up, my friend. You can spend a long time asking why things keep happening to you. Some of those things are genuinely unfair. The song gives you a question you can answer: what can you do next?
                </p>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  Nyamazane uses rain to explain what he means. Nobody asks for a hard season, but he sees how one can help you grow. He wants the song to reach someone who’s so afraid of failing that they haven’t given themselves a chance to try.
                </p>
                <blockquote className="border-l-4 border-[var(--orange)] py-2 pl-5 text-2xl font-black leading-tight tracking-[-0.04em] md:text-4xl">
                  “The future is far, but you must keep going.”
                  <cite className="mt-3 block text-[9px] font-black not-italic uppercase tracking-[0.14em] text-[var(--muted)]">— Nyamazane</cite>
                </blockquote>
                <p className="editorial-copy text-lg leading-[1.8] md:text-xl">
                  Hard work can’t guarantee the future you want. It can put you in a position to do something about it. That might mean writing when you don’t have a studio, sending a beat when you don’t know what will come back, or knocking on a door you’ve walked past before. If the whole journey feels too long today, start with the part you can walk.
                </p>
              </section>

              <section aria-label="Listen to the single" className="grid gap-5 border-t-4 border-[var(--foreground)] pt-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
                <div className="relative aspect-square overflow-hidden bg-[var(--cream)]" data-reveal="image">
                  <Image
                    src="/images/release-desk/lide-ibanga/lide-ibanga-artwork.jpg"
                    alt="Single artwork for Lide Ibanga by Dazzling Que and Nyamazane"
                    fill
                    sizes="(min-width: 640px) 22rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[var(--muted)]">Dazzling Que × Nyamazane / Single</p>
                  <h2 className="mt-3 text-4xl font-black uppercase leading-[0.88] tracking-[-0.06em] md:text-6xl">Lide Ibanga.</h2>
                  <a
                    href="https://ditto.fm/lide-ibanga"
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-6 inline-flex min-h-12 items-center gap-3 bg-[var(--foreground)] px-5 py-4 text-[10px] font-black uppercase tracking-[0.12em] text-white transition-colors hover:bg-[var(--acid)] hover:text-[var(--foreground)]"
                  >
                    Listen to the single
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span>
                  </a>
                  <p className="editorial-copy mt-4 text-sm leading-relaxed text-[var(--muted)]">Based on accounts shared by Dazzling Que and Nyamazane. Ventures Crew is supporting the release.</p>
                </div>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
