import { ref } from "vue";

import type { Locale } from "./types";

export const locale = ref<Locale | null>(null);
export const translations = ref<Record<string, string>>({});
/** True once the first load has finished, even if it failed. */
export const translationsReady = ref(false);
