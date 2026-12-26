import gsap from "gsap";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ref, onMounted, onUnmounted, watch } from "vue";
import { isTransitioning } from "./useProjectTransition";
import { prefersReducedMotion } from "../utils/motion";

export const lenis = ref<Lenis | null>(null);

/** Scrolls to a section or offset; jumps when the user prefers reduced motion. */
export const scrollTo = (target: string | number) => {
  lenis.value?.scrollTo(target, { immediate: prefersReducedMotion() });
};

const handleScroll = () => {
  ScrollTrigger.update();
};

export const useScroll = () => {
  const tick = (time: number) => {
    const instance = lenis.value;
    if (!instance) return;

    instance.raf(time * 1000);
  };

  const createNewLenis = () => {
    if (lenis.value) {
      lenis.value.destroy();
      lenis.value.off("scroll", handleScroll);
    }

    lenis.value = new Lenis({
      lerp: 0.08,
      smoothWheel: !prefersReducedMotion(),
    });

    lenis.value.on("scroll", handleScroll);
  };

  onMounted(() => {
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    createNewLenis();
  });

  watch(isTransitioning, (newIsTransitioning) => {
    if (newIsTransitioning) {
      lenis.value?.stop();
      ScrollTrigger.clearScrollMemory();
    } else {
      lenis.value?.start();
      ScrollTrigger.update();
    }
  });

  onUnmounted(() => {
    gsap.ticker.remove(tick);
    if (lenis.value) {
      lenis.value.off("scroll", handleScroll);
      lenis.value.destroy();
      lenis.value = null;
    }
  });
};
