export type HeroSlide = {
  place: string;
  title: string;
  title2: string;
  description: string;
  image: string;
  /** CSS background-position so the subject (faces, trophy) stays in frame when the photo is cropped wide. */
  focus?: string;
  /** Group photo: on narrow screens the whole photo is shown (no side-cropping) so every member stays visible. */
  people?: boolean;
  ctaText: string;
  ctaHref: string;
};

export const heroSlides: HeroSlide[] = [
  {
    place: "Est. 1995 • Muvattupuzha",
    title: "WELCOME TO",
    title2: "ILAHIA",
    description:
      "Ilahia College of Arts and Science sits on a beautiful green hillock in Muvattupuzha, offering a calm and inspiring space to learn and grow.",
    image: "/assets/images/hero/campus-building.jpg",
    focus: "50% 45%",
    ctaText: "Know More",
    ctaHref: "/about",
  },
  {
    place: "Sports",
    title: "CHAMPIONS OF",
    title2: "ILAHIA",
    description: "Our football team lifts the winners' trophies, celebrated alongside faculty, management and staff.",
    image: "/assets/images/hero/football-winners.jpg",
    focus: "50% 88%",
    people: true,
    ctaText: "Campus Life",
    ctaHref: "/campus-life",
  },
  {
    place: "Arts & Culture",
    title: "CELEBRATING",
    title2: "OUR ARTS",
    description: "Students, staff and guests come together on stage after a vibrant evening of classical and folk performances.",
    image: "/assets/images/hero/cultural-programme.jpg",
    focus: "50% 30%",
    people: true,
    ctaText: "Explore Activities",
    ctaHref: "/academics/activities",
  },
  {
    place: "Our Campus",
    title: "LIFE ON THE",
    title2: "HILLTOP",
    description: "Open grounds, green slopes and academic blocks — a campus made for learning, play and community.",
    image: "/assets/images/hero/campus-ground.jpg",
    focus: "50% 62%",
    ctaText: "Playgrounds",
    ctaHref: "/resources/playgrounds",
  },
  {
    place: "Green Initiatives",
    title: "GROWING",
    title2: "TOGETHER",
    description: "Students and faculty plant saplings on campus, even in the monsoon rain, in a shared commitment to a greener future.",
    image: "/assets/images/hero/tree-planting.jpg",
    focus: "50% 55%",
    people: true,
    ctaText: "See Headlines",
    ctaHref: "/headlines",
  },
];
