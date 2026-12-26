<script setup lang="ts">
const props = defineProps<{
  isActive?: boolean;
  isDarkTheme?: boolean;
}>();
</script>

<template>
  <button
    type="button"
    class="header-link"
    data-cursor="circle-white"
    :class="{ 'header-link-active': props.isActive, 'header-link-dark': props.isDarkTheme }"
  >
    <slot></slot>
  </button>
</template>

<style scoped lang="scss">
.header-link {
  letter-spacing: 0.02em;
  font-weight: 700;
  border: none;
  background: none;
  transition: color 0.1s ease-in-out;
  font-size: var(--font-size-xs);
  width: 100px;
  @media (max-width: 539px) {
    /* Viewport minus margins, gap, bar padding and language switch (78px). */
    width: min(100px, calc((100vw - var(--space-outer) * 2 - 92px) / 3));
  }
  @media (max-width: 359px) {
    font-size: 10px;
  }
  min-height: 44px;
  @include mixins.mq("md") {
    font-size: var(--font-size-md);
    width: 132px;
  }
  white-space: nowrap;
  text-transform: uppercase;
  z-index: 2;
  border-radius: 100px;
  padding: var(--space-xxs) 0;

  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transition:
      background-color 0.1s ease-in-out,
      opacity 0.1s ease-in-out;
    background-color: var(--color-text-400);
    border-radius: 100px;
    z-index: -1;
    opacity: 0;
  }

  &-dark {
    &::after {
      background-color: var(--color-darkest);
    }
  }

  &-active {
    &::after {
      opacity: 0 !important;
    }
  }

  @include mixins.hover {
    &:hover {
      color: var(--color-white-400);

      &::after {
        opacity: 1;
      }
    }
  }
}
</style>
