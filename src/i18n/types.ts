import type { LOCALES } from "./constants";
import type es from "./messages/es.json";

export type Locale = keyof typeof LOCALES;

/** Spanish sets the shape: a text missing from another language fails the type check. */
export type Messages = typeof es;
export type TextKey = keyof Messages["ui"];
export type ProjectSlug = keyof Messages["projects"];
