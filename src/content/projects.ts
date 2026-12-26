import { asset } from "../utils/paths";

import type { Locale } from "../i18n/types";
import type { TagVariant } from "../types/tagVariants";

type Localized<T> = Record<Locale, T>;

export interface Project {
  /** Part of the public URL (/project/<slug>): do not rename. */
  slug: string;
  title: string;
  tags: TagVariant[];
  source: string;
  live?: string;
  /** 16:9 capture of the running project. Required for the featured ones. */
  image?: string;
  featured?: boolean;
  summary: Localized<string>;
  description: Localized<string[]>;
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
    summary: {
      es: "Un salón realista que se explora desde el navegador, con materiales PBR y luz de día o de noche.",
      en: "A realistic living room to explore in the browser, with PBR materials and day or night lighting.",
    },
    description: {
      es: [
        "Salón interactivo en tiempo real hecho con Three.js y TypeScript. Cada objeto se puede seleccionar para verlo de cerca, y la iluminación cambia entre el día y la noche.",
        "Los modelos, de Poly Haven y con licencia CC0, se comprimen con meshopt y WebP. La calidad se ajusta al dispositivo para que funcione también en el móvil.",
      ],
      en: [
        "Interactive real-time living room built with Three.js and TypeScript. Every object can be selected for a close-up, and the lighting switches between day and night.",
        "The models, from Poly Haven under a CC0 licence, are compressed with meshopt and WebP. Quality adapts to the device so that it also runs on phones.",
      ],
    },
  },
  {
    slug: "motor-rpg",
    title: "Motor-RPG.net",
    tags: ["csharp", "dotnet"],
    source: `${GITHUB}/Motor-RPG.net`,
    live: "https://diego-trigo-iglesias.github.io/Motor-RPG.net/",
    image: asset("projects/motor-rpg.webp"),
    featured: true,
    summary: {
      es: "Juego de rol por turnos en .NET con sprites pixel art. Se juega en el navegador con WebAssembly.",
      en: "Turn-based role-playing game in .NET with pixel art sprites. Playable in the browser with WebAssembly.",
    },
    description: {
      es: [
        "Juego de rol por turnos escrito en C#. El núcleo del combate está separado de la interfaz, así que el mismo motor mueve la versión de escritorio, con Raylib, y la versión web, con Blazor WebAssembly.",
        "Tiene seis localizaciones, clases de personaje, inventario de pociones, guardado de partida y tests con xUnit.",
      ],
      en: [
        "Turn-based role-playing game written in C#. The combat core is separate from the interface, so the same engine drives the desktop version, with Raylib, and the web version, with Blazor WebAssembly.",
        "It has six locations, character classes, a potion inventory, saved games and xUnit tests.",
      ],
    },
  },
  {
    slug: "cr-chapela-web",
    title: "Club de Remo Chapela",
    tags: ["react", "javascript", "css"],
    source: `${GITHUB}/react_cr_chapela_web`,
    live: "https://chapelacr.netlify.app/",
    image: asset("projects/cr-chapela-web.webp"),
    featured: true,
    summary: {
      es: "Web de un club de remo: historia, equipo, calendario, resultados, galería y tienda.",
      en: "Website for a rowing club: history, team, calendar, results, gallery and shop.",
    },
    description: {
      es: [
        "Web del Club de Remo Chapela, hecha con React y React Router. Reúne la historia del club, el equipo, el calendario de regatas, los resultados, la galería de fotos y la tienda.",
        "Las imágenes de la galería se sirven desde Firebase Storage y la web está publicada en Netlify.",
      ],
      en: [
        "Website for Club de Remo Chapela, built with React and React Router. It brings together the club's history, team, regatta calendar, results, photo gallery and shop.",
        "Gallery images are served from Firebase Storage and the site is published on Netlify.",
      ],
    },
  },
  {
    slug: "coin-finder",
    title: "Coin Finder",
    tags: ["astro", "typescript", "react"],
    source: `${GITHUB}/coinFinder`,
    live: "https://coin-finder-neon.vercel.app",
    summary: {
      es: "Sube fotos de monedas, analízalas y guarda tu colección.",
      en: "Upload photos of coins, analyse them and keep your collection.",
    },
    description: {
      es: [
        "Aplicación para coleccionistas: sube la foto de una moneda, la compara con las que ya tienes y la guarda en tu colección.",
        "Hecha con Astro y React, con acceso mediante Clerk, base de datos libSQL y procesado de imagen con Sharp. Está desplegada en Vercel y requiere iniciar sesión.",
      ],
      en: [
        "App for coin collectors: upload a photo of a coin, compare it with the ones you already own and save it to your collection.",
        "Built with Astro and React, with Clerk sign-in, a libSQL database and Sharp for image processing. It is deployed on Vercel and requires an account.",
      ],
    },
  },
  {
    slug: "mi-chatbot",
    title: "Mi Chatbot",
    tags: ["java", "spring", "vue", "typescript"],
    source: `${GITHUB}/mi-chatbot`,
    summary: {
      es: "Chat con backend en Spring Boot y frontend en Vue, conectado a la API de OpenAI.",
      en: "Chat with a Spring Boot backend and a Vue frontend, connected to the OpenAI API.",
    },
    description: {
      es: [
        "Aplicación full-stack: una API en Spring Boot recibe los mensajes, consulta la API de OpenAI y devuelve la respuesta a una interfaz de chat hecha con Vue y TypeScript.",
      ],
      en: [
        "Full-stack app: a Spring Boot API receives the messages, queries the OpenAI API and returns the answer to a chat interface built with Vue and TypeScript.",
      ],
    },
  },
  {
    slug: "iot-sensor-simulator",
    title: "IoT Sensor Simulator",
    tags: ["nodered", "node"],
    source: `${GITHUB}/node-red`,
    summary: {
      es: "Flujo de Node-RED que simula sensores de acuicultura y los publica en una API.",
      en: "Node-RED flow that simulates aquaculture sensors and publishes them through an API.",
    },
    description: {
      es: [
        "Genera lecturas simuladas de oxígeno, temperatura, pH, conductividad, turbidez y salinidad, las agrupa por piscinas y las expone en una pequeña API HTTP para consultarlas desde la red local.",
      ],
      en: [
        "Generates simulated readings of oxygen, temperature, pH, conductivity, turbidity and salinity, groups them by pool and exposes them through a small HTTP API on the local network.",
      ],
    },
  },
  {
    slug: "task-manager",
    title: "Task Manager",
    tags: ["vue", "typescript"],
    source: `${GITHUB}/vue-pinia`,
    summary: {
      es: "Lista de tareas con fecha y hora, hecha con Vue 3 y Pinia.",
      en: "To-do list with date and time, built with Vue 3 and Pinia.",
    },
    description: {
      es: [
        "Lista de tareas en Vue 3 y TypeScript con el estado en Pinia. Permite añadir tareas con fecha y hora, marcarlas como completadas y borrarlas.",
      ],
      en: [
        "To-do list in Vue 3 and TypeScript with its state in Pinia. Add tasks with a date and time, mark them as done and delete them.",
      ],
    },
  },
  {
    slug: "star-wars-app",
    title: "Star Wars App",
    tags: ["react", "javascript", "css"],
    source: `${GITHUB}/react-star-wars-app`,
    summary: {
      es: "Personajes de Star Wars con paginación y ficha de detalle, desde la API SWAPI.",
      en: "Star Wars characters with pagination and a detail page, from the SWAPI API.",
    },
    description: {
      es: [
        "Aplicación en React que consulta la API SWAPI y muestra los personajes en tarjetas, con paginación, estados de carga y error, y una página de detalle por personaje.",
      ],
      en: [
        "React app that queries the SWAPI API and shows the characters as cards, with pagination, loading and error states, and a detail page for each character.",
      ],
    },
  },
  {
    slug: "react-k8s-demo",
    title: "React + K8s Demo",
    tags: ["react", "docker", "kubernetes"],
    source: `${GITHUB}/demo-react-docker-k8s`,
    summary: {
      es: "Práctica de despliegue: una app React en Kubernetes con Docker y Minikube.",
      en: "Deployment exercise: a React app on Kubernetes with Docker and Minikube.",
    },
    description: {
      es: [
        "Práctica de contenedores: una página React mínima empaquetada con Docker y desplegada en un clúster local de Minikube con sus manifiestos de Deployment y Service.",
      ],
      en: [
        "Container exercise: a minimal React page packaged with Docker and deployed to a local Minikube cluster with its Deployment and Service manifests.",
      ],
    },
  },
  {
    slug: "vue-slot-machine",
    title: "Vue Slot Machine",
    tags: ["vue", "javascript", "css"],
    source: `${GITHUB}/vue-slot-machine`,
    live: "https://vue-slot-machine.netlify.app/",
    summary: {
      es: "Máquina tragaperras con presupuesto y premios, hecha con Vue.",
      en: "Slot machine with a budget and prizes, built with Vue.",
    },
    description: {
      es: [
        "Máquina tragaperras en Vue y CSS: cada tirada descuenta del presupuesto y las combinaciones tienen premio.",
      ],
      en: ["Slot machine in Vue and CSS: every spin is taken from the budget and matching symbols win a prize."],
    },
  },
  {
    slug: "vue-drag-and-drop",
    title: "Vue Drag & Drop",
    tags: ["vue", "typescript"],
    source: `${GITHUB}/vue-drag-and-drop`,
    live: "https://vue-drag-and-drop-labels.netlify.app/",
    summary: {
      es: "Listas con elementos que se arrastran de una a otra, en Vue 3.",
      en: "Lists with items that can be dragged from one to another, in Vue 3.",
    },
    description: {
      es: [
        "Práctica con la API nativa de arrastrar y soltar en Vue 3 y TypeScript: se crean elementos y se mueven entre listas.",
      ],
      en: [
        "Exercise with the native drag and drop API in Vue 3 and TypeScript: create items and move them between lists.",
      ],
    },
  },
];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug) ?? null;
