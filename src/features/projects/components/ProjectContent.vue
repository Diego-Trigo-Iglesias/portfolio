<script setup lang="ts">
import { computed } from "vue";
import Layout from "../../../components/Layout.vue";
import Link from "../../../components/Link.vue";
import ProjectHero from "./ProjectHero.vue";
import NextProject from "./NextProject.vue";
import { projects } from "../../../content/projects";

import type { Project } from "../../../content/projects";

const { project } = defineProps<{ project: Project }>();

const nextProject = computed(() => projects[(projects.indexOf(project) + 1) % projects.length]!);
</script>

<template>
  <Layout class="project-content">
    <ProjectHero :project="project" />
    <div v-if="project.image" class="project-content-components">
      <img :src="project.image" :alt="project.title" width="1280" height="720" class="project-content-image" />
    </div>
    <div class="grid project-content-next-project-grid">
      <Link :to="`/project/${nextProject.slug}`" replace class="project-content-next-project" data-cursor="arrow">
        <NextProject :project="nextProject" />
      </Link>
    </div>
  </Layout>
</template>

<style scoped lang="scss">
.project-content {
  color: var(--color-text-400);

  &-image {
    width: 100%;
    max-width: 1100px;
    border-radius: var(--radius-lg);
  }

  &-next-project {
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 3 / 11;
    }

    @include mixins.mq("lg") {
      grid-column: 4 / 10;
    }

    @include mixins.mq("xl") {
      grid-column: 5 / 9;
    }

    &-grid {
      padding: 0 var(--space-outer);
      padding-top: var(--space-xl);
      padding-bottom: var(--space-xxxl);
    }
  }

  &-components {
    padding: 20px var(--space-outer);
    background-color: var(--color-background-400);
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-xxl);
    gap: var(--space-xxl);

    @include mixins.mq("md") {
      padding: 64px var(--space-outer);
    }
  }
}
</style>
