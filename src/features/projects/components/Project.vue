<script setup lang="ts">
import { computed, watch } from "vue";
import { projectId, projectVisible, recentProjectId } from "../../../composables/useRouteObserver";
import { isTransitioning } from "../../../composables/useProjectTransition";
import { findProject } from "../../../content/projects";
import ProjectContent from "./ProjectContent.vue";
import Footer from "../../../components/Footer.vue";
import Link from "../../../components/Link.vue";
import { t } from "../../../i18n/utils/translate";
import { lenis } from "../../../composables/useScroll";

// The last project stays rendered while the page slides out.
const project = computed(() => (recentProjectId.value ? findProject(recentProjectId.value) : null));

watch(
  [projectId, isTransitioning],
  () => {
    if (!projectId.value || isTransitioning.value) return;
    lenis.value?.scrollTo(0, { immediate: true });
  },
  { immediate: true },
);
</script>

<template>
  <div class="project">
    <div :class="['project-content-wrapper', projectVisible && 'project-content-wrapper-visible']">
      <ProjectContent v-if="project && projectVisible" :project="project" />
      <div v-else-if="projectVisible" class="project-error">
        <h1>{{ t("project-not-found") }}</h1>
        <Link to="/" class="project-error-link">{{ t("back-to-home") }}</Link>
      </div>
      <Footer v-if="projectVisible" class="project-footer" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.project {
  min-height: calc(var(--lvh) * 100);
  background-color: var(--color-background-300);
  max-width: calc(var(--lvw) * 100);
  overflow: hidden;

  &-content-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: 100%;
    opacity: 0;
    transition: opacity 0.4s ease-out;

    &-visible {
      opacity: 1;
    }
  }

  &-footer {
    position: relative;
    margin-top: auto;
    color: var(--color-text-400);
  }

  ::selection {
    background: var(--color-accent-400);
    color: var(--color-accent-text-400);
    text-shadow: none;
  }

  ::-moz-selection {
    background: var(--color-accent-400);
    color: var(--color-accent-text-400);
    text-shadow: none;
  }

  &-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 60vh;
    padding: 4rem 2rem;
    color: var(--color-text-400);
    text-align: center;

    &-link {
      margin-top: 1rem;
      padding: 0.75rem 2rem;
      background: var(--color-accent-400);
      color: var(--color-accent-text-400);
      border-radius: 100px;
      font-weight: 700;
    }
  }
}
</style>
