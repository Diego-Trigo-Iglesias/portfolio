import { waypoints } from "./waypoints";
import { scenes } from "./scenes";
import { about } from "./transitions/about";
import { intro } from "./intro";

export const transitions = {
  about,
};

let isInitialized = false;

const init = () => {
  if (isInitialized) return;
  scenes.init();
  waypoints.init();
  intro.play();
  isInitialized = true;
};

const destroy = () => {
  if (!isInitialized) return;
  scenes.destroy();
  waypoints.destroy();
  isInitialized = false;
};

export const animations = { init, destroy };
