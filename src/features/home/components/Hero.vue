<script setup lang="ts">
import Banner from "../../../components/Banner.vue";
import { preloaderVisible } from "../../../composables/usePreloader";
import { t } from "../../../i18n/utils/translate";
</script>

<template>
  <div class="hero">
    <div class="hero-content grid">
      <div class="hero-content-inner" id="hero-content-inner">
        <div class="hero-content-copys">
          <h1 class="hero-title">Diego<br />Trigo Iglesias</h1>
          <Banner class="hero-banner" :copy="t('job-title')" v-if="!preloaderVisible" animated />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero {
  height: calc(var(--lvh) * 100);
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;

  /* Portrait: text on top, scene below. Landscape: text left, scene right. */
  &-content {
    height: 46%;
    align-content: center;
    padding-top: 72px;

    @include mixins.landscape {
      height: 100%;
      padding-top: 0;
    }

    &-inner {
      grid-column: 1 / 13;

      @include mixins.landscape {
        grid-column: 1 / 9;
      }

      @include mixins.landscape-large {
        @include mixins.mq("lg") {
          grid-column: 2 / 9;
        }
      }
    }

    &-copys {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--space-md);
      width: fit-content;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.01em;
    line-height: 1.05;
    font-size: clamp(2.5rem, 11.5vw, 5.5rem);

    @include mixins.landscape {
      font-size: clamp(2.25rem, 5.6vw, 6rem);
    }
  }

  &-banner {
    transform: rotate(-3deg);
  }
}
</style>
