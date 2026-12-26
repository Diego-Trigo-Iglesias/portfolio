import { createApp } from "vue";
import "@fontsource-variable/inter";
import "./assets/styles/index.scss";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { restoreDeepLink } from "./utils/deepLink";

gsap.registerPlugin(ScrollTrigger);

// Must run before the app reads the current route.
restoreDeepLink();

const { default: App } = await import("./App.vue");
createApp(App).mount("#app");
