<script setup lang="ts">
import { LOCALES } from "../i18n/constants";
import { locale } from "../i18n/store";
import { changeLocale } from "../i18n/utils/locale";
import { t } from "../i18n/utils/translate";

defineProps<{ isDarkTheme?: boolean }>();
</script>

<template>
  <div role="group" :aria-label="t('language')" :class="['lang-switch', { 'lang-switch-dark': isDarkTheme }]">
    <span class="lang-switch-thumb" :class="{ 'lang-switch-thumb-end': locale === 'en' }" aria-hidden="true"></span>
    <button
      v-for="(language, code) in LOCALES"
      :key="code"
      type="button"
      class="lang-switch-option"
      :lang="code"
      :title="language.name"
      :aria-label="`${code.toUpperCase()}: ${language.name}`"
      :aria-pressed="locale === code"
      data-cursor="circle-white"
      @click="changeLocale(code)"
    >
      {{ code }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.lang-switch {
  position: relative;
  display: flex;
  padding: 3px;
  border-radius: 100px;
  background-color: var(--color-beige-500);
  color: var(--color-white-400);
  transition:
    color 0.1s ease-in-out,
    background-color 0.1s ease-in-out;

  &-dark {
    background-color: var(--color-dark-blue-500);
    color: var(--color-darkest);
  }

  &-thumb {
    position: absolute;
    top: 3px;
    left: 3px;
    width: calc(50% - 3px);
    height: calc(100% - 6px);
    border-radius: 100px;
    background-color: var(--color-white-400);
    transition: transform 0.3s var(--ease-smooth);

    &-end {
      transform: translateX(100%);
    }
  }

  &-option {
    position: relative;
    width: 36px;
    height: 44px;
    border: none;
    border-radius: 100px;
    background: none;
    color: inherit;
    font-size: var(--font-size-xs);
    font-weight: 700;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    transition: color 0.2s ease-in-out;

    &[aria-pressed="true"] {
      color: var(--color-darkest);
    }

    @include mixins.mq("md") {
      width: 44px;
      font-size: var(--font-size-md);
    }

    @include mixins.hover {
      &[aria-pressed="false"]:hover {
        text-decoration: underline;
      }
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .lang-switch-thumb {
    transition: none;
  }
}
</style>
