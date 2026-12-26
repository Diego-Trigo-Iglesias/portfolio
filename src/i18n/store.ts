import { ref, shallowRef } from "vue";

import type { Locale, Messages } from "./types";

export const locale = ref<Locale | null>(null);
/** Every text of the active language, or null until it loads. */
export const messages = shallowRef<Messages | null>(null);
/** True once the first load has finished, even if it failed. */
export const translationsReady = ref(false);
