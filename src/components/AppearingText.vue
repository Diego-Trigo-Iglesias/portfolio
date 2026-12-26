<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import gsap from "gsap";
import { BREAKPOINTS } from "../utils/sizes";
import { prefersReducedMotion } from "../utils/motion";

const props = defineProps<{
  text: string;
  steps: number;
  duration: number;
}>();

const emit = defineEmits<{
  "timeline:created": [timeline: gsap.core.Timeline];
}>();

/**
 * Types the text `steps` letters at a time when the parent plays the timeline.
 * Progress is relative so that one timeline survives a change of language.
 */
const progress = ref(1);
const visibleLetters = computed(() =>
  Math.min(props.text.length, Math.ceil((progress.value * props.text.length) / props.steps) * props.steps),
);

const timeline = gsap.timeline({ paused: true });
if (!prefersReducedMotion() && window.innerWidth >= BREAKPOINTS.md) {
  timeline.fromTo(progress, { value: 0 }, { value: 1, duration: props.duration, ease: "none", immediateRender: false });
}
emit("timeline:created", timeline);

onBeforeUnmount(() => timeline.kill());
</script>

<template>
  <span class="appearing-text"
    ><span>{{ text.slice(0, visibleLetters) }}</span
    ><span class="appearing-text-rest">{{ text.slice(visibleLetters) }}</span></span
  >
</template>

<style scoped>
.appearing-text {
  display: block;
}

/* Keeps its space, so the layout does not move, and stays readable for screen readers. */
.appearing-text-rest {
  opacity: 0;
}
</style>
