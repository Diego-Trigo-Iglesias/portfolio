<script setup lang="ts">
import { computed } from "vue";
import Tag from "../../../components/Tag.vue";
import ProjectLinks from "./ProjectLinks.vue";
import { locale } from "../../../i18n/store";
import { LOCALE_DEFAULT } from "../../../i18n/constants";

import type { Project } from "../../../content/projects";

const { project } = defineProps<{ project: Project }>();
const description = computed(() => project.description[locale.value ?? LOCALE_DEFAULT]);
</script>

<template>
  <div class="project-hero grid">
    <div class="project-hero-top">
      <div class="project-hero-title-wrapper">
        <h1 class="project-hero-title" :key="project.slug">{{ project.title }}</h1>
      </div>
      <div class="project-hero-tags">
        <Tag v-for="tag in project.tags" :key="tag" :variant="tag" />
      </div>
    </div>
    <div class="project-hero-description">
      <p v-for="paragraph in description" :key="paragraph">{{ paragraph }}</p>
    </div>
    <ProjectLinks :project="project" class="project-hero-buttons" />
  </div>
</template>

<style scoped lang="scss">
.project-hero {
  padding: 0 var(--space-outer);
  padding-bottom: 48px;
  padding-top: calc(var(--height-header) + 24px);
  @include mixins.mq("md") {
    padding-bottom: 64px;
  }

  &-buttons {
    grid-row: 3;
    grid-column: 1 / 13;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    margin-top: var(--space-md);
    width: 100%;
    @include mixins.mq("md") {
      gap: var(--space-md);
      width: fit-content;
      grid-column: 1 / 6;
      grid-row: 2;
      margin-top: 0;
    }
    @include mixins.mq("lg") {
      grid-column: 2 / 6;
    }
  }

  &-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
  }

  &-title {
    font-size: var(--font-size-title-lg);
    color: var(--color-text-400);
    line-height: var(--line-height-title);
    transform: translateY(0%);
    animation: project-hero-title-visible 0.5s var(--ease-smooth);
    max-width: 100%;
    @media (max-width: 399px) {
      font-size: var(--font-size-title-md);
    }
    @include mixins.mq("md") {
      font-size: var(--font-size-title-xl);
    }

    @keyframes project-hero-title-visible {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }

    &-wrapper {
      overflow: hidden;
    }
  }

  &-description {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    color: var(--color-text-400);
    line-height: var(--line-height-copy);
    grid-column: 1 / 13;
    align-self: center;
    max-width: 100%;
    @include mixins.mq("md") {
      grid-row: 1;
      grid-column: 6 / 12;
    }
    @include mixins.mq("lg") {
      grid-row: 1;
      grid-column: 7 / 12;
    }
    @include mixins.mq("xl") {
      grid-row: 1;
      grid-column: 7 / 11;
    }
  }

  &-top {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    grid-row: 1;
    align-self: top;
    grid-column: 1 / 13;
    max-width: 100%;
    @include mixins.mq("md") {
      grid-column: 1 / 6;
    }
    @include mixins.mq("lg") {
      grid-column: 2 / 6;
    }
  }
}
</style>
