export const LOCALES = {
  es: { name: "Español" },
  en: { name: "English" },
} as const satisfies Record<string, { name: string }>;

export const LOCALE_DEFAULT: keyof typeof LOCALES = "es";
