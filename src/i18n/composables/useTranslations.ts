import { nextTick, watch } from "vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { locale, messages, translationsReady } from "../store";
import { readStoredLocale, storeLocale } from "../utils/storage";
import { isLocale } from "../utils/locale";
import { t } from "../utils/translate";
import { LOCALE_DEFAULT } from "../constants";

import type { Locale, Messages } from "../types";

const loaders: Record<Locale, () => Promise<{ default: Messages }>> = {
  es: () => import("../messages/es.json"),
  en: () => import("../messages/en.json"),
};

const detectLocale = (): Locale => {
  const stored = readStoredLocale();
  if (isLocale(stored)) return stored;

  const preferred = navigator.language.split("-")[0];
  return isLocale(preferred) ? preferred : LOCALE_DEFAULT;
};

const updateDocument = (newLocale: Locale) => {
  document.documentElement.lang = newLocale;
  document.title = t("meta-title");
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta-description"));
};

export const useTranslations = () => {
  watch(locale, async (newLocale, oldLocale) => {
    if (!newLocale) return;

    try {
      const loaded = (await loaders[newLocale]()).default;
      // The user may have switched again while this one was loading.
      if (newLocale !== locale.value) return;

      messages.value = loaded;
      updateDocument(newLocale);
      storeLocale(newLocale);
      // The page height changes with the length of the texts.
      if (oldLocale) nextTick(() => ScrollTrigger.refresh());
    } catch (error) {
      console.error(`Error loading the texts in "${newLocale}":`, error);
      if (oldLocale && newLocale === locale.value) locale.value = oldLocale;
    }
    translationsReady.value = true;
  });

  locale.value = detectLocale();
};
