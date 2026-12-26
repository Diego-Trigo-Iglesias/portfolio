import { watch } from "vue";
import { loadTranslations } from "../utils/load";
import { locale, translations, translationsReady } from "../store";
import { readStoredLocale, storeLocale } from "../utils/storage";
import { isLocale } from "../utils/locale";
import { t } from "../utils/translate";
import { LOCALE_DEFAULT } from "../constants";

import type { Locale } from "../types";

const detectLocale = (): Locale => {
  const stored = readStoredLocale();
  if (isLocale(stored)) return stored;

  const preferred = navigator.language.split("-")[0];
  return isLocale(preferred) ? preferred : LOCALE_DEFAULT;
};

const updateDocument = (newLocale: Locale) => {
  document.documentElement.lang = newLocale;
  if (t("meta-title")) document.title = t("meta-title");
  if (t("meta-description")) {
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("meta-description"));
  }
};

export const useTranslations = () => {
  watch(
    locale,
    async (newLocale) => {
      if (!newLocale) return;
      const messages = await loadTranslations("common", newLocale);

      // The user may have switched again while this one was loading.
      if (newLocale !== locale.value) return;

      if (messages) translations.value = messages;
      translationsReady.value = true;
      updateDocument(newLocale);
      storeLocale(newLocale);
    },
    { immediate: true },
  );

  locale.value = detectLocale();
};
