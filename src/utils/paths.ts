/** Deployment base ("/portfolio/" on GitHub Pages), defined once in vite.config.ts. */
const BASE = import.meta.env.BASE_URL;
const BASE_PREFIX = BASE.replace(/\/$/, "");

/** URL of a file served from /public. */
export const asset = (file: string) => `${BASE}${file.replace(/^\//, "")}`;

/** App route ("/project/x") -> browser path ("/portfolio/project/x"). */
export const toBrowserPath = (route: string) => `${BASE_PREFIX}${route.startsWith("/") ? route : `/${route}`}`;

/** Browser path -> app route. */
export const toRoute = (pathname: string) => {
  const isUnderBase = pathname === BASE_PREFIX || pathname.startsWith(`${BASE_PREFIX}/`);
  const route = isUnderBase ? pathname.slice(BASE_PREFIX.length) : pathname;
  return route.length > 1 ? route.replace(/\/$/, "") : "/";
};
