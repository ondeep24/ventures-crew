export type ArtistRelease = {
  artist: string;
  title: string;
  format: string;
  story: string;
  artwork?: string;
  artworkAlt?: string;
  href: string;
  linkLabel: string;
  storyHref?: string;
};

export const artistReleases: ArtistRelease[] = [
  {
    artist: "Dazzling Que × Nyamazane",
    title: "Lide Ibanga",
    format: "Single · Release Desk 001",
    artwork: "/images/release-desk/lide-ibanga/lide-ibanga-artwork.jpg",
    artworkAlt: "Lide Ibanga single artwork by Dazzling Que and Nyamazane",
    story:
      "A meeting on campus, years of searching, and a song about finding the strength to keep going.",
    href: "https://ditto.fm/lide-ibanga",
    linkLabel: "Listen to the single",
    storyHref: "/release-desk/lide-ibanga",
  },
  {
    artist: "WASEMBO",
    title: "Bare with Me",
    format: "Single · Out now",
    artwork: "/images/releases/wasembo-bare-with-me.webp",
    artworkAlt: "WASEMBO — Bare with Me single artwork",
    story:
      "WASEMBO’s latest single is out now. Follow the official smart link to choose a platform and listen.",
    href: "https://share.amuse.io/track/wasembo-bare-with-me",
    linkLabel: "Listen to the single",
  },
  {
    artist: "WASEMBO",
    title: "The Midnight Groove",
    format: "Album · Out now",
    story:
      "Some titles set a scene before the first note. The Midnight Groove is WASEMBO’s new album—a project to explore one track at a time, then carry into the rest of the night.",
    href: "https://share.amuse.io/album/wasembo-the-midnight-groove",
    linkLabel: "Listen to the album",
  },
];
