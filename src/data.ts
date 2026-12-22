import type { IconType } from "react-icons";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiNodedotjs,
  SiDocker, SiDigitalocean, SiLinux, SiWordpress, SiPhp, SiMongodb, SiGit,
  SiFigma, SiSanity, SiStripe, SiVercel, SiRedux, SiAppwrite, SiShadcnui,
} from "react-icons/si";
import ktmliv from "./assets/Images/ktmliv.jpg";
import trendbazaar from "./assets/Images/Trendbazaar.png";
import anon from "./assets/Images/anon.jpg";
import blog from "./assets/Images/blog.jpg";

export const profile = {
  name: "Subham Rajbhandari",
  role: "Software & DevOps Engineer",
  location: "Kathmandu, Nepal",
  email: "subhamrajbhandari@gmail.com",
  github: "https://github.com/21subham",
  linkedin: "https://www.linkedin.com/in/subham-rajbhandari-4808a6236/",
  instagram: "https://www.instagram.com/subham_rb/",
  resume: `${import.meta.env.BASE_URL}Subham_Rajbhandari_Resume.pdf`,
  now: "DevOps at Narmada Infosys",
};

export const nav = [
  { id: "work", label: "Work" },
  { id: "playground", label: "Try it" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "3", label: "roles across web, sysadmin & DevOps" },
  { value: "7+", label: "projects shipped and deployed" },
  { value: "1", label: "live client site serving real bookings" },
  { value: "B.Sc.", label: "CSIT, Vedas College, 2024" },
];

export const tools: { name: string; Icon: IconType }[] = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Docker", Icon: SiDocker },
  { name: "DigitalOcean", Icon: SiDigitalocean },
  { name: "Linux", Icon: SiLinux },
  { name: "WordPress", Icon: SiWordpress },
  { name: "PHP", Icon: SiPhp },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Sanity", Icon: SiSanity },
  { name: "Stripe", Icon: SiStripe },
  { name: "Vercel", Icon: SiVercel },
  { name: "Git", Icon: SiGit },
  { name: "Figma", Icon: SiFigma },
];

export const services = [
  {
    n: "01",
    title: "Frontend & full-stack",
    body: "Next.js and React apps with auth, payments and a CMS behind them. Fast, clean, and easy to read on any screen.",
    tags: ["React", "Next.js", "TypeScript", "shadcn/ui"],
  },
  {
    n: "02",
    title: "DevOps & cloud",
    body: "Containerise it, put it on a droplet, keep it running. I set up DigitalOcean infra and support the apps on it.",
    tags: ["Docker", "DigitalOcean", "Linux"],
  },
  {
    n: "03",
    title: "Networks & monitoring",
    body: "Building network monitoring tools and designing networks for rural locations across Nepal.",
    tags: ["Monitoring", "Network design", "Sysadmin"],
  },
  {
    n: "04",
    title: "WordPress that people can run",
    body: "Custom WordPress builds with ACF and clean admin screens, so the client edits content without calling me.",
    tags: ["WordPress", "ACF", "SQL"],
  },
];

export type Project = {
  title: string;
  year: string;
  kind: string;
  headline: string;
  points: string[];
  stack: string[];
  live?: string;
  code?: string;
  image?: string;
};

export const featured: Project[] = [
  {
    title: "Kathmandu Living",
    year: "2025",
    kind: "Client · WordPress · Live",
    headline: "Rebuilt a live apartment-rental site for the Kathmandu Valley.",
    points: [
      "Refactored and revamped the whole UI for a modern look and better UX",
      "Integrated SQL, Google Maps and Airbnb booking",
      "Cleaned up the backend with ACF + Contact Form 7 so staff can manage listings",
    ],
    stack: ["WordPress", "PHP", "ACF", "SQL", "Google Maps"],
    live: "https://www.kathmanduliving.com/",
    image: ktmliv,
  },
  {
    title: "TrendBazaar",
    year: "2024",
    kind: "E-commerce · Next.js",
    headline: "A full store with passkeys, roles and Stripe checkout.",
    points: [
      "SSR with Next.js, Sanity as CMS with generated types",
      "Login, passkeys and role-based authorization with Clerk",
      "Stripe payments and a polished shadcn/ui interface",
    ],
    stack: ["Next.js", "Sanity", "Clerk", "Stripe", "Tailwind"],
    live: "https://trendbazaar-three.vercel.app/",
    image: trendbazaar,
  },
  {
    title: "Anon Message",
    year: "2024",
    kind: "Social · Next.js",
    headline: "Send anonymous messages, with real sign-up and OTP.",
    points: [
      "Sign-up / login with OTP verification by email (Resend)",
      "Forms with react-hook-form, UI with shadcn",
      "Deployed on Vercel",
    ],
    stack: ["Next.js", "shadcn/ui", "Resend", "Vercel"],
    live: "https://learnnext-mocha.vercel.app/",
    image: anon,
  },
  {
    title: "BlogSite",
    year: "2024",
    kind: "Content · Web app",
    headline: "Write, publish and read blog posts.",
    points: ["Create and publish posts with a simple editor", "Auth and storage handled by the backend"],
    stack: ["React", "Appwrite", "Tailwind"],
    live: "https://blog-site-rust-rho.vercel.app/",
    image: blog,
  },
];

export const more: Project[] = [
  {
    title: "AudioScribe",
    year: "2024",
    kind: "ML · Web app",
    headline: "Turns audio into text, then translates it to any language, in the browser.",
    points: [],
    stack: ["React", "ML models", "Web Workers"],
    live: "https://scribe-wheat.vercel.app/",
  },
  {
    title: "Nepali Date Extension",
    year: "2024",
    kind: "Browser extension",
    headline: "Nepali dates, events and festivals, one click away in your browser.",
    points: [],
    stack: ["JavaScript", "Chrome APIs"],
    code: "https://github.com/21subham/nepali-date",
  },
  {
    title: "This portfolio",
    year: "2026",
    kind: "React · Vite",
    headline: "You're on it. Press ⌘K for a surprise or two.",
    points: [],
    stack: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    code: "https://github.com/21subham/Portfolio",
  },
];

export const journey = [
  {
    year: "Now",
    title: "Software / DevOps Engineer",
    org: "Narmada Infosys",
    where: "Remote",
    when: "Current",
    summary: "Monitoring apps, cloud infra and networks for rural Nepal.",
    points: [
      "Build network **monitoring applications**",
      "Set up and run cloud infrastructure on **DigitalOcean droplets**",
      "**Containerise and deploy** client apps with Docker, then support them",
      "Design **networks for rural locations** in Nepal",
    ],
    stack: ["Docker", "DigitalOcean", "Linux", "Networking"],
  },
  {
    year: "2024",
    title: "System Administrator Intern",
    org: "Grafi Offshore",
    where: "Sanepa, Lalitpur",
    when: "Jun – Sep 2024",
    summary: "Servers, cables and keeping the office online.",
    points: [
      "Installed and updated **server operating systems**",
      "Maintained physical infra: **servers, cables, hubs, PCs**",
      "Managed **IPs and software** across the department",
    ],
    stack: ["Linux", "Windows Server", "Networking"],
  },
  {
    year: "2024",
    title: "B.Sc. CSIT",
    org: "Vedas College",
    where: "Jawalakhel, Lalitpur",
    when: "Graduated 2024",
    summary: "Computer Science & IT degree.",
    points: [
      "Coursework: **Data Structures & Algorithms**, Web Technology, Software Engineering",
      "Also: Database Management, **Artificial Intelligence**, OOP, Statistics",
      "Software Project Management",
    ],
    stack: ["DSA", "Databases", "AI", "OOP"],
  },
  {
    year: "2023",
    title: "Web Development Intern",
    org: "Manaslu Expert",
    where: "Thamel, Kathmandu",
    when: "May – Sep 2023",
    summary: "First real team, first real client launch.",
    points: [
      "Helped **launch the company portfolio site**, which brought in new clients",
      "Built responsive, reusable UI with **Next.js and Tailwind**",
      "Wired up REST APIs for data and auth; fixed bugs across devices",
    ],
    stack: ["Next.js", "Tailwind", "JavaScript", "Git"],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "SQL", "HTML / CSS"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Redux", "Bootstrap"] },
  { group: "Backend & data", items: ["Node.js", "MongoDB", "Appwrite", "Sanity", "Stripe", "Clerk"] },
  { group: "DevOps & infra", items: ["Docker", "DigitalOcean", "Linux", "Vercel", "Git / GitHub", "Networking"] },
  { group: "CMS & design", items: ["WordPress", "ACF", "Contact Form 7", "Figma"] },
];

// Badges shown beside skills, mapped by name.
export const skillIcons: Record<string, IconType> = {
  TypeScript: SiTypescript, JavaScript: SiJavascript, PHP: SiPhp, React: SiReact,
  "Next.js": SiNextdotjs, "Tailwind CSS": SiTailwindcss, "shadcn/ui": SiShadcnui, Redux: SiRedux,
  "Node.js": SiNodedotjs, MongoDB: SiMongodb, Appwrite: SiAppwrite, Sanity: SiSanity, Stripe: SiStripe,
  Docker: SiDocker, DigitalOcean: SiDigitalocean, Linux: SiLinux, Vercel: SiVercel, "Git / GitHub": SiGit,
  WordPress: SiWordpress, Figma: SiFigma,
};
