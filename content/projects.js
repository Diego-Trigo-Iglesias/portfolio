const GITHUB = "https://github.com/Diego-Trigo-Iglesias";

/**
 * In display order. The texts live in es.json and en.json, under the slug.
 * The slug is part of the public URL (/project/<slug>/): do not rename.
 * `image`: 16:9 capture in public/projects; the projects that have one are the featured ones.
 * `gallery`: optional extra 16:9 captures (public/projects) shown on the project page.
 */
export const projects = [
  {
    slug: "digital-garden",
    title: "Digital Garden",
    tags: ["WebGL2", "JavaScript", "GLSL"],
    source: `${GITHUB}/digital-garden`,
    live: "https://diego-trigo-iglesias.github.io/digital-garden/",
    image: "digital-garden.webp",
  },
  {
    slug: "casa-3d",
    title: "Casa 3D",
    tags: ["Three.js", "TypeScript", "Bun"],
    source: `${GITHUB}/casa-3d`,
    live: "https://diego-trigo-iglesias.github.io/casa-3d/",
    image: "casa-3d.webp",
  },
  {
    slug: "motor-rpg",
    title: "Leyendas de Valdumbra",
    tags: ["C#", ".NET", "Raylib", "Blazor"],
    source: `${GITHUB}/Motor-RPG.net`,
    live: "https://diego-trigo-iglesias.github.io/Motor-RPG.net/",
    image: "motor-rpg.webp",
    gallery: ["motor-rpg-guerrero.webp", "motor-rpg-picaro.webp", "motor-rpg-dragon.webp", "motor-rpg-titulo.webp"],
  },
  {
    slug: "cr-chapela-web",
    title: "Club de Remo Chapela",
    tags: ["React", "JavaScript", "CSS"],
    source: `${GITHUB}/react_cr_chapela_web`,
    live: "https://chapelacr.netlify.app/",
    image: "cr-chapela-web.webp",
  },
  {
    slug: "coin-finder",
    title: "Coin Finder",
    tags: ["Astro", "TypeScript", "React"],
    source: `${GITHUB}/coinFinder`,
    live: "https://coin-finder-neon.vercel.app",
  },
  {
    slug: "newshub",
    title: "NewsHub",
    tags: ["Next.js", "TypeScript", "Docker"],
    source: `${GITHUB}/newsAPI`,
  },
  {
    slug: "iot-sensor-simulator",
    title: "IoT Sensor Simulator",
    tags: ["Node-RED", "Node.js"],
    source: `${GITHUB}/node-red`,
  },
  {
    slug: "react-k8s-demo",
    title: "React + K8s Demo",
    tags: ["React", "Docker", "Kubernetes"],
    source: `${GITHUB}/demo-react-docker-k8s`,
  },
  {
    slug: "mi-chatbot",
    title: "Mi Chatbot",
    tags: ["Java", "Spring Boot", "Vue.js", "TypeScript"],
    source: `${GITHUB}/mi-chatbot`,
  },
];
