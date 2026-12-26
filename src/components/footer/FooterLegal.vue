<script setup lang="ts">
import { computed } from "vue";
import { t } from "../../i18n/utils/translate";
import { locale } from "../../i18n/store";
import { asset } from "../../utils/paths";

const folder = computed(() => (locale.value === "es" ? "es/" : ""));
</script>

<template>
  <div class="footer-top-links-legal">
    <a :href="asset(`${folder}privacy.html`)" class="footer-link">{{ t("privacy") }}</a>
    <a :href="asset(`${folder}legal.html`)" class="footer-link">{{ t("legal") }}</a>
  </div>
</template>

<style scoped lang="scss">
.footer-top-links-legal {
  display: flex;
  flex-direction: row;
  gap: var(--space-md);

  @media (max-width: 399px) {
    gap: var(--space-sm);
  }
}

.footer-link {
  font-weight: 700;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  min-height: 44px;

  &:hover {
    text-decoration: underline;
  }
}
</style>
