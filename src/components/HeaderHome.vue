<script setup lang="ts">
import HeaderLink from "./HeaderLink.vue";
import { onMounted, ref } from "vue";
import { t } from "../i18n/utils/translate";
import { scrollTo } from "../composables/useScroll";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHeaderTheme } from "../composables/useHeaderTheme";
import { projectId } from "../composables/useRouteObserver";

type Active = "about" | "projects" | "contact";
const active = ref<Active | null>(null);
const sections: Active[] = ["about", "projects", "contact"];
const mounted = ref(false);
const bar = ref({ transform: "" });
const { isDarkTheme: dark, hasScrolledIntoView: visible } = useHeaderTheme();
const updateBar = () => {
  const i = sections.indexOf(active.value as Active);
  bar.value = { transform: `translateX(${i * 100}%)` };
};
onMounted(() => {
  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: `#${section}`,
      start: section === "about" ? "top 22.5%" : "top center",
      end: "bottom center",
      onEnter: () => {
        active.value = section;
        updateBar();
      },
      onEnterBack: () => {
        active.value = section;
        updateBar();
      },
      onLeave: () => (active.value = null),
      onLeaveBack: () => (active.value = null),
    });
  });
  ScrollTrigger.refresh();
  mounted.value = true;
});
</script>
<template>
  <nav
    :aria-label="t('main-navigation')"
    :class="['header-home', { 'header-home-mounted': mounted, 'header-home-isProjectPage': projectId !== null }]"
  >
    <div :class="['header-home-links', { 'header-home-links-dark': dark }]">
      <div
        :class="[
          'header-home-bar',
          { 'header-home-bar-active': active !== null && visible, 'header-home-bar-dark': dark },
        ]"
        :style="bar"
      ></div>
      <HeaderLink
        v-for="section in sections"
        :key="section"
        :is-active="active === section"
        :class="[
          'header-home-link',
          { 'header-home-link-active': active === section && visible },
          'children-unclickable',
        ]"
        @click="scrollTo(`#${section}`)"
        :is-dark-theme="dark"
        :aria-current="active === section ? 'true' : undefined"
        >{{ t(section) }}</HeaderLink
      >
    </div>
  </nav>
</template>
<style scoped lang="scss">
.header-home {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-index-header-home);
  height: var(--height-header);
  align-items: center;
  justify-content: center;
  display: flex;
  opacity: 0;
  transition:
    opacity 0.3s ease-in-out,
    transform var(--transition-route-duration) var(--transition-route-ease);
  &-isProjectPage {
    transform: translateX(-50%) translateY(-100%);
  }
  /* On phones it shares the row with the language switch. */
  @media (max-width: 539px) {
    left: var(--space-outer);
    transform: none;
    &-isProjectPage {
      transform: translateY(-100%);
    }
  }
  &-mounted {
    opacity: 1;
  }
  &-links {
    position: relative;
    display: flex;
    padding: 3px;
    background-color: var(--color-beige-500);
    border-radius: 100px;
    color: var(--color-white-400);
    transition:
      color 0.1s ease-in-out,
      background-color 0.1s ease-in-out;
    &-dark {
      background-color: var(--color-dark-blue-500);
      color: var(--color-darkest);
    }
  }
  &-bar {
    position: absolute;
    top: 3px;
    left: 3px;
    height: calc(100% - 6px);
    width: calc((100% - 6px) / 3);
    background: var(--color-orange-400);
    border-radius: 100px;
    transition:
      transform 0.3s var(--ease-smooth),
      opacity 0.1s ease-in-out,
      background-color 0.1s ease-in-out;
    z-index: 1;
    opacity: 0;
    &-dark {
      background-color: var(--color-white-400);
    }
    &-active {
      opacity: 1;
    }
  }
  &-link {
    position: relative;
    z-index: 2;
    &-active {
      color: var(--color-darkest);
    }
  }
}
</style>
