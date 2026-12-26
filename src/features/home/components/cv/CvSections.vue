<script setup lang="ts">
import { messages } from "../../../../i18n/store";
import { t } from "../../../../i18n/utils/translate";
import ExperienceTimeline from "./ExperienceTimeline.vue";
import EducationList from "./EducationList.vue";
import CertificationList from "./CertificationList.vue";
</script>

<template>
  <section v-if="messages" class="cv-sections">
    <h2 class="cv-title">{{ t("experience") }}</h2>
    <ExperienceTimeline :experiences="messages.experience" />

    <h2 class="cv-title cv-title-spaced">{{ t("education") }}</h2>
    <EducationList :items="messages.education" />

    <h2 class="cv-title cv-title-spaced">{{ t("certifications") }}</h2>
    <CertificationList :items="messages.certifications" />
  </section>
</template>

<style scoped lang="scss">
.cv-sections {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

@media (min-width: 840px) {
  .cv-sections {
    padding: 3rem 1.5rem;
  }
}

.cv-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text-100);
  margin: 0 0 1rem;
  position: relative;
  letter-spacing: -0.01em;
}

@media (min-width: 840px) {
  .cv-title {
    font-size: 1.5rem;
    margin: 0 0 1.5rem;
  }
}

.cv-title::after {
  content: "";
  display: block;
  width: 48px;
  height: 3px;
  background: var(--color-accent);
  margin-top: 0.5rem;
  border-radius: 2px;
}

.cv-title-spaced {
  margin-top: 2.5rem;
}

@media (min-width: 840px) {
  .cv-title-spaced {
    margin-top: 3.5rem;
  }
}
</style>
