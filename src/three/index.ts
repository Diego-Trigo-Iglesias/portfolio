import { camera } from "./core/camera";
import { renderer } from "./core/renderer";
import { objects } from "./objects";
import { renderTarget } from "./core/renderTarget";
import { threeSizes } from "./utils/sizes";
import { resources } from "../utils/resources";
import { raycast } from "./utils/raycast";

let boot: (() => void) | null = null;

const init = (canvas: HTMLCanvasElement, onReady: () => void) => {
  // The camera also places the "about" boxes, so it is needed without WebGL too.
  threeSizes.init(canvas);
  camera.init();

  boot = () => {
    renderTarget.init();
    if (!renderer.init(canvas)) return;

    objects.init();
    raycast.init();
    onReady();
  };

  if (resources.isReady) {
    boot();
  } else {
    resources.on("ready", boot);
  }
};

const destroy = () => {
  if (boot) resources.off("ready", boot);
  boot = null;
  raycast.destroy();
  threeSizes.destroy();
  renderTarget.destroy();
  renderer.destroy();
  objects.destroy();
  camera.destroy();
};

export const three = { init, destroy };
