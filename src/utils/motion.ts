const query = typeof window === "undefined" ? null : window.matchMedia("(prefers-reduced-motion: reduce)");

/** Single place where the user's motion preference is read. */
export const prefersReducedMotion = () => query?.matches ?? false;
