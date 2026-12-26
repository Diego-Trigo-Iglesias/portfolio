<script setup lang="ts">
import { t } from "../../../i18n/utils/translate";
import Social from "../../../components/Social.vue";
import { mail } from "../../../content/social";
</script>

<template>
  <section class="contact grid" aria-labelledby="contact-title">
    <div class="contact-content">
      <h2 id="contact-title" class="contact-title">{{ t("lets-work-together") }}</h2>
      <p class="contact-intro">{{ t("contact-intro") }}</p>
      <a :href="mail.url" class="contact-mail">{{ mail.address }}</a>
      <Social variant="background" />
    </div>
  </section>
</template>

<style scoped lang="scss">
.contact {
  width: 100%;
  max-width: calc(var(--svw) * 100);
  padding: 96px var(--space-outer);

  @include mixins.mq("md") {
    padding-block: 144px;
  }

  &-content {
    position: relative;
    grid-column: 1 / 13;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    max-width: 100%;

    @include mixins.mq("sm") {
      grid-column: 1 / 8;
    }

    @include mixins.mq("md") {
      gap: var(--space-lg);
      grid-column: 1 / 9;
    }

    @include mixins.mq("lg") {
      grid-column: 2 / 9;
    }
  }

  &-intro {
    font-size: var(--font-size-xl);
    line-height: 1.5;
    color: var(--color-text-300);
  }

  &-mail {
    width: fit-content;
    padding: 10px 0;
    font-size: var(--font-size-xl);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-thickness: 2px;
    overflow-wrap: anywhere;
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    font-size: var(--font-size-title-md);
    line-height: var(--line-height-title);
    max-width: 100%;

    @include mixins.mq("sm") {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.mq("xl") {
      font-size: var(--font-size-title-xl);
    }
  }
}
</style>
