export type ProjectTag = "Animation" | "Authentication" | "Creative Dev" | "Design" | "Development" | "E-commerce" | "Full Stack" | "Fullstack" | "LLMs" | "Next.js" | "React" | "Sanity" | "Storybook" | "Tailwind CSS" | "Unity";

export type Project = {
  id: string;
  title: string;
  category: string;
  client: string;
  year: number;
  summary: string;
  tags: ProjectTag[];
  href?: string;
  images?: string[];
};

export const projects: Project[] = [
  {
    id: "mess-ai",
    title: "Mess AI",
    category: "Development",
    client: "EK",
    year: 2026,
    summary: "A school assignment involving the development and comparison of two different AI agent toolchains.",
    tags: ["Design", "Development", "LLMs"],
    href: "",
    images: ["/images/mess-ai/mess-ai-image-1.png", "/images/mess-ai/mess-ai-image-2.png"],
  },
  {
    id: "x-clone",
    title: "X Clone",
    category: "Development",
    client: "EK",
    year: 2025,
    summary: "A clone of the popular social media platform X, built with Python, Flask, and MariaDB.",
    tags: ["Development", "Fullstack", "Authentication"],
    href: "https://webdevmess.eu.pythonanywhere.com/danish",
    images: ["/images/x-clone/x-clone-image-1.png", "/images/x-clone/x-clone-image-2.png"],
  },
  {
    id: "ciotto-website",
    title: "CIOTTO Website",
    category: "Web Design & Development",
    client: "CIOTTO",
    year: 2025,
    summary: "My multimedia design final exam project involved designing and developing a complete brand identity and website for CIOTTO.",
    tags: ["Design", "Development", "Creative Dev", "E-commerce"],
    href: "https://ciotto-optimeret.vercel.app/",
    images: ["/images/ciotto/ciotto-image-1.png", "/images/ciotto/ciotto-image-2.png", "/images/ciotto/ciotto-image-3.png"],
  },
  {
    id: "akqa-flight",
    title: "Flight to Orbit",
    category: "Web Design & Development",
    client: "AKQA",
    year: 2025,
    summary: "A 6 week project during my internship at AKQA Denmark, involving the development of a website for a fictional space debris agency.",
    tags: ["Design", "Development", "Creative Dev", "Animation"],
    href: "https://akqa-dk-flight-orbit-2025.vercel.app/",
    images: ["/images/flight-to-orbit/flight-to-orbit-image-1.png", "/images/flight-to-orbit/flight-to-orbit-image-2.png", "/images/flight-to-orbit/flight-to-orbit-image-3.png", "/images/flight-to-orbit/flight-to-orbit-image-4.png"],
  },
  {
    id: "foo-fest-website",
    title: "Foo Fest Website",
    category: "Web Design & Development",
    client: "KEA",
    year: 2025,
    summary: "My 3rd semester exam project involved designing and developing a website for the fictional festival Foo Fest.",
    tags: ["Design", "Development", "Creative Dev"],
    href: "https://foofest-1djfa4bgz-sebastian-elias-engelbreths-projects.vercel.app/",
    images: ["/images/foo-fest/foo-fest-image-1.png", "/images/foo-fest/foo-fest-image-2.png", "/images/foo-fest/foo-fest-image-3.png"],
  },
  {
    id: "barselona-website",
    title: "Barselona Website",
    category: "Web Design & Development",
    client: "Barselona",
    year: 2024,
    summary: "My 2nd semester exam project involved creating a completely reimagined website for the danish band Barselona.",
    tags: ["Design", "Development", "Creative Dev", "E-commerce"],
    href: "https://eksamen-barselona-sebastian.netlify.app/",
    images: ["/images/barselona/barselona-image-1.avif", "/images/barselona/barselona-image-2.png", "/images/barselona/barselona-image-3.png"],
  },
  {
    id: "girl-talk-website",
    title: "Girl Talk Website",
    category: "Web Design & Development",
    client: "Girl Talk",
    year: 2024,
    summary: "Designed and developed a single-page site for Girl Talk, showcasing their parental counseling service.",
    tags: ["Design", "Development", "Creative Dev"],
    href: "https://keagirltalk.netlify.app/",
    images: ["/images/girl-talk/girl-talk-image-1.png", "/images/girl-talk/girl-talk-image-2.png", "/images/girl-talk/girl-talk-image-3.png"],
  },
  {
    id: "cph-light-festival-website",
    title: "CPH Light Festival Website",
    category: "Web Design & Development",
    client: "CPH Light Festival",
    year: 2024,
    summary: "Redesigned and developed the website for Copenhagen Light Festival with a fresh approach.",
    tags: ["Design", "Development", "Creative Dev"],
    href: "https://clf-team-19.netlify.app/",
    images: ["/images/light-festival/light-festival-image-1.png", "/images/light-festival/light-festival-image-2.png", "/images/light-festival/light-festival-image-3.png"],
  },
  {
    id: "vild-mad-website",
    title: "Vild Mad Website",
    category: "Web Design & Development",
    client: "Supertusch",
    year: 2024,
    summary: "Designed and developed a themed website for Supertusch to educate 7th-grade students about foraging.",
    tags: ["Design", "Development", "Creative Dev"],
    href: "https://forestflavours.netlify.app/",
    images: ["/images/vild-mad/vild-mad-image-1.png", "/images/vild-mad/vild-mad-image-2.png", "/images/vild-mad/vild-mad-image-3.png"],
  },
  {
    id: "mettes-mink-mission-game",
    title: "Mette's Mink Mission Game",
    category: "Web Design & Development",
    client: "KEA",
    year: 2023,
    summary: "Designed and developed an interactive animated satirical game for a school project.",
    tags: ["Design", "Development", "Animation"],
    href: "https://minkmission.netlify.app/",
    images: ["/images/mink-mission/mink-mission-image-1.png", "/images/mink-mission/mink-mission-image-2.png", "/images/mink-mission/mink-mission-image-3.png"],
  },
];
