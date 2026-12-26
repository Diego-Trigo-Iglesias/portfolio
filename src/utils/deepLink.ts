const KEY = "portfolio-redirect";

/**
 * GitHub Pages answers unknown paths with 404.html, which stores the requested
 * path and sends the visitor to the home page. This puts the path back.
 */
export const restoreDeepLink = () => {
  try {
    const path = sessionStorage.getItem(KEY);
    if (!path) return;
    sessionStorage.removeItem(KEY);
    if (path.startsWith(import.meta.env.BASE_URL)) window.history.replaceState(null, "", path);
  } catch {
    // Without storage the visitor simply lands on the home page.
  }
};
