<script setup lang="ts">
import Button from "./Button.vue";
import LangSwitch from "./LangSwitch.vue";
import Logo from "./Logo.vue";
import { t } from "../i18n/utils/translate";
import { projectId } from "../composables/useRouteObserver";
import { mail } from "../content/social";
import ButtonRound from "./ButtonRound.vue";
import ArrowRight from "./icons/ArrowRight.vue";
import { useHeaderNav } from "./header/useHeaderNav";
const { isDarkTheme, scrolledPastHeroVisible, handleBackToTop, handleBackClick, classNames, getInTouchClassNames } =
  useHeaderNav();
</script>
<template>
  <header :class="classNames">
    <div class="header-left">
      <ButtonRound
        v-if="projectId !== null"
        variant="accent"
        @click="handleBackClick"
        :aria-label="t('back-to-home')"
        :class="{ 'header-back': true, 'header-back-isProjectPage': projectId !== null }"
        data-cursor="circle-white"
      >
        <ArrowRight class="header-back-icon" />
      </ButtonRound>
    </div>
    <button
      type="button"
      :aria-label="t('back-to-top')"
      :tabindex="scrolledPastHeroVisible && projectId === null ? 0 : -1"
      :class="{
        'header-logo': true,
        'header-logo-isProjectPage': projectId !== null,
        'header-logo-clickable': scrolledPastHeroVisible,
        'children-unclickable': true,
      }"
      @click="handleBackToTop"
      data-cursor="circle-white"
    >
      <Logo class="header-logo-image" />
    </button>
    <div class="header-right">
      <Button renderAs="a" variant="accent" :href="mail.url" :class="getInTouchClassNames" data-cursor="circle-white">
        {{ t("get-in-touch") }}
      </Button>
      <LangSwitch :is-dark-theme="isDarkTheme && projectId === null" />
    </div>
  </header>
</template>
<style scoped lang="scss">
.header {
  position: fixed;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  left: 50%;
  transform: translateX(-50%);
  width: var(--breakpoint-xxxl);
  padding: 0 var(--space-outer);
  max-width: 100%;
  z-index: var(--z-index-header);
  height: var(--height-header);
  pointer-events: none;
  --scrolled: 0;
  box-sizing: border-box;
  &-scrolled {
    --scrolled: 1;
  }
  &-back {
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s ease-in-out;
    transition-delay: 0.1s;
    pointer-events: auto;
    &-icon {
      width: 100%;
      transform: rotate(180deg);
    }
    &-isProjectPage {
      pointer-events: auto;
      opacity: 1;
    }
  }
  &-left {
    position: absolute;
    left: var(--space-outer);
    top: 50%;
    transform: translateY(-50%);
  }
  &-get-in-touch {
    width: fit-content;
    &-isProjectPage {
      opacity: 1 !important;
    }
  }
  &-right {
    position: absolute;
    right: var(--space-outer);
    top: 50%;
    transform: translateY(-50%);
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }
  &-get-in-touch {
    display: none;
    @include mixins.mq("lg") {
      display: flex;
    }
  }
  &-logo {
    display: none;
    gap: var(--space-xs);
    transition: color 0.2s ease-in-out;
    opacity: var(--scrolled);
    pointer-events: none;
    border: none;
    background: none;
    &-clickable {
      pointer-events: all;
    }
    @include mixins.mq("md") {
      display: flex;
      gap: var(--space-sm);
    }
    &-isProjectPage {
      transition: opacity 0.2s ease-in-out;
      pointer-events: none;
      opacity: 0;
    }
    &-image {
      width: 36px;
      @include mixins.mq("md") {
        width: 40px;
      }
    }
    &-text {
      font-weight: 900;
      font-size: 18px;
      @include mixins.mq("md") {
        font-size: 20px;
      }
    }
  }
}
</style>
