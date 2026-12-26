<script setup lang="ts">
import Button from "./Button.vue";
import { locale } from "../i18n/store";
import { changeLocale } from "../i18n/utils/locale";
import { t } from "../i18n/utils/translate";

const handleLangSwitch = () => {
  changeLocale(locale.value === "es" ? "en" : "es");
};
</script>

<template>
  <Button variant="border" :aria-label="t('switch-language')" @click="handleLangSwitch" data-cursor="circle-white">{{
    locale === "es" ? "EN" : "ES"
  }}</Button>
</template>
