<script setup lang="ts">
import { t } from "../../../i18n/utils/translate";

import type { Project } from "../../../content/projects";

defineProps<{ project: Project }>();
</script>

<template>
  <div class="project-links">
    <a
      v-if="project.live"
      class="project-link project-link-primary"
      :href="project.live"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${t('live-view')}: ${project.title}`"
      >{{ t("live-view") }}</a
    >
    <a
      class="project-link"
      :href="project.source"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="`${t('source-code')}: ${project.title}`"
      >{{ t("source-code") }}</a
    >
  </div>
</template>

<style scoped lang="scss">
.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.project-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 20px;
  border: 2px solid var(--color-text-400);
  border-radius: 100px;
  font-size: var(--font-size-sm);
  font-weight: 700;
  white-space: nowrap;
  transition:
    background-color 0.1s ease-in-out,
    color 0.1s ease-in-out;

  &-primary {
    background-color: var(--color-text-400);
    color: var(--color-white-400);
  }

  @include mixins.hover {
    &:hover {
      background-color: var(--color-accent-400);
      color: var(--color-accent-text-400);
    }
  }
}
</style>
