import { ref, watch } from "vue";
import { translationsReady } from "../i18n/store";

export const preloaderVisible = ref(true);

/**
 * The page is shown as soon as its texts are ready. The 3D scene keeps loading
 * in the background and fades in on its own (see useHomeScene).
 */
export const usePreloader = () => {
  watch(
    translationsReady,
    (ready) => {
      if (!ready) return;
      document.body.classList.remove("is-loading");
      document.querySelector(".preloader")?.classList.add("preloader-hidden");
      preloaderVisible.value = false;
    },
    { immediate: true, flush: "post" },
  );
};
