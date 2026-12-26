<script setup lang="ts">
import { onMounted } from "vue";
import { projects } from "../../../content/projects";
import FeaturedCard from "../../projects/components/FeaturedCard.vue";
import ProjectRow from "../../projects/components/ProjectRow.vue";
import NotchSection from "../../../components/NotchSection.vue";
import Banner from "../../../components/Banner.vue";
import { t } from "../../../i18n/utils/translate";

const emit = defineEmits<{ loaded: [] }>();

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

onMounted(() => emit("loaded"));
</script>

<template>
  <section class="projects" aria-labelledby="projects-title">
    <NotchSection class="projects-notch-start" />
    <NotchSection class="projects-notch-end" />
    <div class="grid">
      <div class="projects-title">
        <Banner class="projects-title-banner" :copy="t('selected')" size="sm" animated />
        <h2 id="projects-title" class="projects-title-copy">{{ t("projects") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="projects-cards">
        <FeaturedCard v-for="project in featured" :key="project.slug" :project="project" />
      </div>
      <div class="projects-more">
        <h3 class="projects-more-title">{{ t("more-projects") }}</h3>
        <ul>
          <ProjectRow v-for="project in others" :key="project.slug" :project="project" />
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.projects {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  gap: var(--space-xl);
  padding-left: var(--space-outer);
  padding-right: var(--space-outer);
  background-color: var(--color-beige-400);
  min-height: calc(var(--lvh) * 100 + var(--radius-xxl));
  padding-top: 96px;
  padding-bottom: 96px;

  @include mixins.mq("md") {
    padding-top: 144px;
    padding-bottom: 144px;
    gap: var(--space-xxl);
  }

  @include mixins.mq("lg") {
    gap: var(--space-xxxl);
  }

  &-title {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;
    max-width: 100%;

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 1 / 8;
    }

    &-copy {
      font-weight: 900;
      letter-spacing: 0.02em;
      font-size: var(--font-size-title-md);
      max-width: 100%;

      @include mixins.mq("sm") {
        font-size: var(--font-size-title-lg);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xl);
      }
    }

    &-banner {
      position: absolute;
      top: 0;
      left: -8px;
      transform: translate(0, -20%) rotate(-4deg);

      @include mixins.mq("lg") {
        left: -16px;
        transform: translate(0, -20%) rotate(-6deg);
      }
    }
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-background-400);
      --icon-color: var(--color-background-400);
    }
  }

  &-cards,
  &-more {
    grid-column: 1 / span 12;
    max-width: 100%;

    @include mixins.mq("xl") {
      grid-column: 2 / span 10;
    }
  }

  &-cards {
    display: grid;
    gap: 24px;

    @include mixins.mq("md") {
      grid-template-columns: repeat(2, 1fr);

      > :first-child {
        grid-column: 1 / -1;
      }
    }
  }

  &-more {
    margin-top: var(--space-xl);

    &-title {
      margin-bottom: var(--space-md);
      font-size: var(--font-size-title-sm);
      font-weight: 800;
    }
  }
}
</style>
