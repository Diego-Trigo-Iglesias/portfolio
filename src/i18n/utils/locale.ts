import { locale } from "../store";
import { LOCALES } from "../constants";

import type { Locale } from "../types";

export const isLocale = (value: unknown): value is Locale => typeof value === "string" && Object.hasOwn(LOCALES, value);

export const changeLocale = (newLocale: Locale) => {
  locale.value = newLocale;
};
