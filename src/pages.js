import { readFileSync } from "node:fs";
import { projects } from "../content/projects.js";
import { heading } from "./letters.js";

export const ORIGIN = "https://diego-trigo-iglesias.github.io";
export const BASE = "/portfolio/";
const MAIL = "diegotrigoiglesias@gmail.com";
const GITHUB = "https://github.com/Diego-Trigo-Iglesias";
const LINKEDIN = "https://www.linkedin.com/in/diego-trigo-iglesias";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const css = read("./styles.css");
const texts = { es: JSON.parse(read("../content/es.json")), en: JSON.parse(read("../content/en.json")) };

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const escape = (text) => text.replace(/[&<>"]/g, (character) => ENTITIES[character]);

const url = (lang, path = "") => `${BASE}${lang === "en" ? "en/" : ""}${path}`;
/** Heading in the letters of this site. */
const title = (text) => heading(text, escape(text));
const list = (items, render) => items.map(render).join("");
const tags = (items) => (items.length ? `<ul class="tags">${list(items, (tag) => `<li>${escape(tag)}</li>`)}</ul>` : "");
const image = (project, loading, alt = "") =>
  `<img src="${BASE}projects/${project.image}" alt="${escape(alt)}" width="1280" height="720" loading="${loading}" decoding="async"${loading === "eager" ? ' fetchpriority="high"' : ""}>`;

/** The 3D scene takes a while to get ready, so it starts once the page has been drawn. */
const afterPaint = `<script type="module">requestAnimationFrame(() => setTimeout(() => import("${BASE}school.js").catch(() => {})))</script>`;

const person = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Diego Trigo Iglesias",
  jobTitle: "Full-Stack & R&D Developer",
  url: `${ORIGIN}${BASE}`,
  image: `${ORIGIN}${BASE}og.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Moaña", addressRegion: "Pontevedra", addressCountry: "ES" },
  worksFor: { "@type": "Organization", name: "FishFarmFeeder" },
  alumniOf: { "@type": "EducationalOrganization", name: "Aula Estudio" },
  knowsAbout: ["TypeScript", "React", "Next.js", "Vue.js", "Node.js", "Java", "PostgreSQL", "Docker", "MQTT", "IoT"],
  sameAs: [GITHUB, LINKEDIN],
});

/** `path` is the address without the language: the same page exists in both. */
const layout = ({ lang, path, title, description, body, head = "", canonical = true }) => {
  const { ui } = texts[lang];
  const other = lang === "es" ? "en" : "es";
  const section = (id) => `<a href="${url(lang)}#${id}">${escape(ui[id])}</a>`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="author" content="Diego Trigo Iglesias">
<meta name="color-scheme" content="dark">
${canonical ? `<link rel="canonical" href="${ORIGIN}${url(lang, path)}">
<link rel="alternate" hreflang="es" href="${ORIGIN}${url("es", path)}">
<link rel="alternate" hreflang="en" href="${ORIGIN}${url("en", path)}">
<link rel="alternate" hreflang="x-default" href="${ORIGIN}${url("es", path)}">` : ""}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Diego Trigo Iglesias">
<meta property="og:locale" content="${lang === "es" ? "es_ES" : "en_US"}">
<meta property="og:locale:alternate" content="${other === "es" ? "es_ES" : "en_US"}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
${canonical ? `<meta property="og:url" content="${ORIGIN}${url(lang, path)}">` : ""}
<meta property="og:image" content="${ORIGIN}${BASE}og.jpg">
<meta property="og:image:alt" content="${escape(ui["og-image-alt"])}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<link rel="icon" type="image/svg+xml" href="${BASE}icon.svg">
<link rel="apple-touch-icon" href="${BASE}icon.png">
<meta name="theme-color" content="#0a1a8f">
${head}<style>${css}</style>
</head>
<body>
<a class="skip" href="#content">${escape(ui.skip)}</a>
<header class="bar wide">
<a class="brand" href="${url(lang)}" aria-label="Diego Trigo Iglesias, ${escape(ui["back-to-home"]).toLowerCase()}"><img class="logo" src="${BASE}icon.svg" alt="" width="36" height="36"><span>Diego Trigo</span></a>
<nav aria-label="${escape(ui["main-navigation"])}">${list(["projects", "experience", "contact"], section)}</nav>
<a class="lang" href="${url(other, path)}" lang="${other}" hreflang="${other}" aria-label="${other === "en" ? "English" : "Español"}">${other.toUpperCase()}</a>
</header>
<main id="content" tabindex="-1">
${body}
</main>
<footer class="wide">
<p>© ${new Date().getFullYear()} Diego Trigo Iglesias</p>
<p><a href="${url(lang, "privacy/")}">${escape(ui.privacy)}</a> <a href="${url(lang, "legal/")}">${escape(ui.legal)}</a></p>
</footer>
</body>
</html>
`;
};

const card = (project, lang) => {
  const { ui, projects: copy } = texts[lang];
  const name = escape(project.title);
  return `<article class="card">
<a class="shot" href="${url(lang, `project/${project.slug}/`)}" tabindex="-1" aria-hidden="true">${image(project, "lazy")}</a>
<h3><a href="${url(lang, `project/${project.slug}/`)}">${title(project.title)}</a></h3>
<p>${escape(copy[project.slug].summary)}</p>
<p class="links"><a href="${project.live}" aria-label="${escape(ui["live-view"])}: ${name}">${escape(ui["live-view"])}</a> <a href="${project.source}" aria-label="${escape(ui.code)}: ${name}">${escape(ui.code)}</a></p>
</article>`;
};

const home = (lang) => {
  const { ui, route, experience, education, certifications, projects: copy } = texts[lang];
  const body = `<canvas data-greeting="${escape(ui.greeting)}" aria-hidden="true"></canvas>
<section class="hero wide" data-figure>
<h1>${title("Diego Trigo Iglesias")}</h1>
<div class="intro">
<p class="role">${escape(ui["job-title"])}</p>
<p>${escape(ui["about-tagline"])}</p>
<p class="actions"><a class="button" href="#projects">${escape(ui.projects)}</a> <a href="#contact">${escape(ui["get-in-touch"])}</a></p>
</div>
</section>
<section class="route wide" data-figure>
<h2>${title(ui["route-title"])}</h2>
<ol>${list(route, ({ name, role }) => `<li><strong>${escape(name)}</strong>${escape(role)}</li>`)}</ol>
</section>
<section class="projects wide" id="projects" data-figure>
<h2>${title(ui.projects)}</h2>
<div class="cards">${list(
    projects.filter((project) => project.image),
    (project) => card(project, lang),
  )}</div>
<h3 class="more">${title(ui["more-projects"])}</h3>
<ul class="rows">${list(
    projects.filter((project) => !project.image),
    (project) =>
      `<li><a href="${url(lang, `project/${project.slug}/`)}">${escape(project.title)}</a><p>${escape(copy[project.slug].summary)}</p>${tags(project.tags)}</li>`,
  )}</ul>
</section>
<section class="cv wide" id="experience" data-cover>
<h2>${title(ui.experience)}</h2>
<ol class="jobs">${list(
    experience,
    (job) => `<li><p class="when">${escape(job.period)}</p><div><h3>${escape(job.role)}</h3><p class="where">${escape(job.company)}</p>
<ul>${list(job.description, (line) => `<li>${escape(line)}</li>`)}</ul>${tags(job.technologies)}</div></li>`,
  )}</ol>
<h2>${title(ui.education)}</h2>
<ol class="jobs">${list(education, (item) => `<li><p class="when">${escape(item.period)}</p><div><h3>${escape(item.degree)}</h3><p class="where">${escape(item.institution)}</p></div></li>`)}</ol>
<h2>${title(ui.certifications)}</h2>
<ul class="certs">${list(certifications, (item) => `<li><strong>${escape(item.title)}</strong>${escape(item.issuer)}, ${escape(item.date)}</li>`)}</ul>
</section>
<section class="contact wide" id="contact" data-figure>
<h2>${title(ui["lets-work-together"])}</h2>
<p>${escape(ui["contact-intro"])}</p>
<a class="mail" href="mailto:${MAIL}">${MAIL}</a>
<p class="links"><a href="${GITHUB}">GitHub</a> <a href="${LINKEDIN}">LinkedIn</a></p>
</section>
${afterPaint}`;
  return layout({
    lang,
    path: "",
    title: ui["meta-title"],
    description: ui["meta-description"],
    body,
    head: `<link rel="modulepreload" href="${BASE}school.js">\n<script type="application/ld+json">${person}</script>\n`,
  });
};

const projectPage = (lang, project) => {
  const { ui, projects: copy } = texts[lang];
  const { summary, description } = copy[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const body = `<article class="project wide">
<p><a href="${url(lang)}#projects">${escape(ui.projects)}</a></p>
<h1>${title(project.title)}</h1>
<p class="summary">${escape(summary)}</p>
${project.image ? image(project, "eager", `${ui["screenshot-alt"]}: ${project.title}`) : ""}
${project.gallery ? `<div class="gallery">${list(project.gallery, (name, index) => `<img src="${BASE}projects/${name}" alt="${escape(`${ui["screenshot-alt"]}: ${project.title} (${index + 1})`)}" width="800" height="450" loading="lazy" decoding="async">`)}</div>` : ""}
<div class="detail"><div>${list(description, (text) => `<p>${escape(text)}</p>`)}</div>
<div>${tags(project.tags)}<p class="actions">${project.live ? `<a class="button" href="${project.live}">${escape(ui["live-view"])}</a> ` : ""}<a href="${project.source}">${escape(ui.code)}</a></p></div></div>
</article>
<a class="next wide" href="${url(lang, `project/${next.slug}/`)}"><span>${escape(ui["next-project"])}</span><strong>${title(next.title)}</strong></a>`;
  return layout({
    lang,
    path: `project/${project.slug}/`,
    title: `${project.title} - Diego Trigo Iglesias`,
    description: summary,
    body,
  });
};

const textPage = (lang, path, name, paragraphs, head, canonical = true) =>
  layout({
    lang,
    path,
    title: `${name} - Diego Trigo Iglesias`,
    description: name,
    head,
    canonical,
    body: `<article class="project wide"><h1>${title(name)}</h1><div class="detail"><div>${list(paragraphs, (text) => `<p>${text}</p>`)}</div></div></article>`,
  });

const NO_INDEX = '<meta name="robots" content="noindex">\n';

/** Every page of the site: file name in dist → HTML. */
export const pages = () => {
  const files = {};
  for (const lang of ["es", "en"]) {
    const { ui } = texts[lang];
    const folder = lang === "en" ? "en/" : "";
    const mail = `<a href="mailto:${MAIL}">${MAIL}</a>`;
    files[`${folder}index.html`] = home(lang);
    for (const project of projects) files[`${folder}project/${project.slug}/index.html`] = projectPage(lang, project);
    files[`${folder}legal/index.html`] = textPage(
      lang,
      "legal/",
      ui.legal,
      [
        `${escape(ui["legal-owner"])}: Diego Trigo Iglesias, ${mail}`,
        `${escape(ui["legal-place"])}: ${escape(ui.location)}`,
        escape(ui["legal-purpose"]),
        escape(ui["legal-rights"]),
      ],
      NO_INDEX,
    );
    files[`${folder}privacy/index.html`] = textPage(
      lang,
      "privacy/",
      ui.privacy,
      [escape(ui["privacy-data"]), escape(ui["privacy-hosting"]), escape(ui["privacy-links"]), mail],
      NO_INDEX,
    );
  }
  const { ui } = texts.es;
  files["404.html"] = textPage(
    "es",
    "",
    ui["not-found-title"],
    [`<a class="button" href="${url("es")}">${escape(ui["back-to-home"])}</a> <a href="${url("en")}" lang="en" hreflang="en">English</a>`],
    NO_INDEX,
    false,
  );
  return files;
};

/** Indexable pages, with their languages, for sitemap.xml. */
export const sitemap = () => {
  const paths = ["", ...projects.map((project) => `project/${project.slug}/`)];
  const loc = (lang, path) => `${ORIGIN}${url(lang, path)}`;
  const entries = paths.flatMap((path) =>
    ["es", "en"].map(
      (lang) => `  <url>
    <loc>${loc(lang, path)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${loc("es", path)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${loc("en", path)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc("es", path)}"/>
  </url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
};

export const robots = () => `User-agent: *
Allow: /

Sitemap: ${ORIGIN}${BASE}sitemap.xml
`;
