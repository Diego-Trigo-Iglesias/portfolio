<script setup lang="ts">
import { computed } from "vue";
import Link from "../../../components/Link.vue";
import Tag from "../../../components/Tag.vue";
import ProjectLinks from "./ProjectLinks.vue";
import { locale } from "../../../i18n/store";
import { LOCALE_DEFAULT } from "../../../i18n/constants";

import type { Project } from "../../../content/projects";

const { project } = defineProps<{ project: Project }>();
const summary = computed(() => project.summary[locale.value ?? LOCALE_DEFAULT]);
</script>

<template>
  <article class="featured-card">
    <!-- The title is the accessible link; the image only enlarges the click area. -->
    <Link :to="`/project/${project.slug}`" class="featured-card-media" tabindex="-1" aria-hidden="true">
      <img :src="project.image" alt="" width="1280" height="720" loading="lazy" decoding="async" />
    </Link>
    <div class="featured-card-body">
      <h3 class="featured-card-title">
        <Link :to="`/project/${project.slug}`">{{ project.title }}</Link>
      </h3>
      <p class="featured-card-summary">{{ summary }}</p>
      <ul class="featured-card-tags">
        <li v-for="tag in project.tags" :key="tag"><Tag :variant="tag" /></li>
      </ul>
      <ProjectLinks :project="project" class="featured-card-links" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.featured-card {
  display: flex;
  flex-direction: column;
  background-color: var(--color-white-400);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow:
    0 1px 2px rgb(28 29 33 / 8%),
    0 12px 32px rgb(28 29 33 / 8%);

  &-media {
    display: block;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background-color: var(--color-background-300);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s var(--ease-power2-out);
    }
  }

  &-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 12px;
    padding: 20px;
  }

  &-title {
    font-size: var(--font-size-title-xs);
    font-weight: 800;
  }

  &-summary {
    color: var(--color-text-300);
    line-height: 1.5;
  }

  &-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &-links {
    margin-top: auto;
    padding-top: 8px;
  }

  @include mixins.hover {
    &:hover .featured-card-media img {
      transform: scale(1.03);
    }
  }
}
</style>
