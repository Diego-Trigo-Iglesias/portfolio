<script setup lang="ts">
import { computed } from "vue";
import Link from "../../../components/Link.vue";
import ProjectLinks from "./ProjectLinks.vue";
import { tagLabels } from "../../../types/tagVariants";
import { locale } from "../../../i18n/store";
import { LOCALE_DEFAULT } from "../../../i18n/constants";

import type { Project } from "../../../content/projects";

const { project } = defineProps<{ project: Project }>();
const summary = computed(() => project.summary[locale.value ?? LOCALE_DEFAULT]);
const stack = computed(() => project.tags.map((tag) => tagLabels[tag]).join(" · "));
</script>

<template>
  <li class="project-row">
    <div class="project-row-copy">
      <h4 class="project-row-title">
        <Link :to="`/project/${project.slug}`">{{ project.title }}</Link>
      </h4>
      <p class="project-row-summary">{{ summary }}</p>
      <p class="project-row-stack">{{ stack }}</p>
    </div>
    <ProjectLinks :project="project" />
  </li>
</template>

<style scoped lang="scss">
.project-row {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 0;
  border-top: 1px solid rgb(28 29 33 / 16%);

  @include mixins.mq("md") {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  &-title {
    font-size: var(--font-size-title-xxs);
    font-weight: 700;

    a:hover {
      text-decoration: underline;
    }
  }

  &-summary {
    color: var(--color-text-300);
    line-height: 1.5;
  }

  &-stack {
    margin-top: 4px;
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--color-accent-strong);
  }
}
</style>
