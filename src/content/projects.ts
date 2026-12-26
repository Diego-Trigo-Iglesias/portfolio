import { asset } from "../utils/paths";

import type { ProjectSlug } from "../i18n/types";
import type { TagVariant } from "../types/tagVariants";

/** The texts live in src/i18n/messages, under the slug. */
export interface Project {
  /** Part of the public URL (/project/<slug>): do not rename. */
  slug: ProjectSlug;
  title: string;
  tags: TagVariant[];
  source: string;
  live?: string;
  /** 16:9 capture of the running project. Required for the featured ones. */
  image?: string;
  featured?: boolean;
}

const GITHUB = "https://github.com/Diego-Trigo-Iglesias";

/** In display order. */
export const projects: Project[] = [
  {
    slug: "casa-3d",
    title: "Casa 3D",
    tags: ["three", "typescript"],
    source: `${GITHUB}/casa-3d`,
    live: "https://diego-trigo-iglesias.github.io/casa-3d/",
    image: asset("projects/casa-3d.webp"),
    featured: true,
  },
  {
    slug: "motor-rpg",
    title: "Motor-RPG.net",
    tags: ["csharp", "dotnet"],
    source: `${GITHUB}/Motor-RPG.net`,
    live: "https://diego-trigo-iglesias.github.io/Motor-RPG.net/",
    image: asset("projects/motor-rpg.webp"),
    featured: true,
  },
  {
    slug: "cr-chapela-web",
    title: "Club de Remo Chapela",
    tags: ["react", "javascript", "css"],
    source: `${GITHUB}/react_cr_chapela_web`,
    live: "https://chapelacr.netlify.app/",
    image: asset("projects/cr-chapela-web.webp"),
    featured: true,
  },
  {
    slug: "coin-finder",
    title: "Coin Finder",
    tags: ["astro", "typescript", "react"],
    source: `${GITHUB}/coinFinder`,
    live: "https://coin-finder-neon.vercel.app",
  },
  {
    slug: "mi-chatbot",
    title: "Mi Chatbot",
    tags: ["java", "spring", "vue", "typescript"],
    source: `${GITHUB}/mi-chatbot`,
  },
  {
    slug: "iot-sensor-simulator",
    title: "IoT Sensor Simulator",
    tags: ["nodered", "node"],
    source: `${GITHUB}/node-red`,
  },
  {
    slug: "task-manager",
    title: "Task Manager",
    tags: ["vue", "typescript"],
    source: `${GITHUB}/vue-pinia`,
  },
  {
    slug: "star-wars-app",
    title: "Star Wars App",
    tags: ["react", "javascript", "css"],
    source: `${GITHUB}/react-star-wars-app`,
  },
  {
    slug: "react-k8s-demo",
    title: "React + K8s Demo",
    tags: ["react", "docker", "kubernetes"],
    source: `${GITHUB}/demo-react-docker-k8s`,
  },
  {
    slug: "vue-slot-machine",
    title: "Vue Slot Machine",
    tags: ["vue", "javascript", "css"],
    source: `${GITHUB}/vue-slot-machine`,
    live: "https://vue-slot-machine.netlify.app/",
  },
  {
    slug: "vue-drag-and-drop",
    title: "Vue Drag & Drop",
    tags: ["vue", "typescript"],
    source: `${GITHUB}/vue-drag-and-drop`,
    live: "https://vue-drag-and-drop-labels.netlify.app/",
  },
];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug) ?? null;
