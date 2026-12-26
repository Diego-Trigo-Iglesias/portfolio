import { WebGLRenderer, Vector3 } from "three";
import gsap from "gsap";
import { scene } from "./scene";
import { renderTarget } from "./renderTarget";
import { camera } from "./camera";
import { sceneWeights } from "../../animations/scenes";
import { colors } from "../common/colors";
import { threeSizes } from "../utils/sizes";

import type { Camera, Object3D, Scene } from "three";

let instance: WebGLRenderer | null = null;
let canvas: HTMLCanvasElement | null = null;
let visible = true;
let isActive = false;

const emptyVector = new Vector3();

/** Returns false when the browser cannot create a WebGL context. */
const init = (_canvas: HTMLCanvasElement): boolean => {
  if (instance) return true;
  canvas = _canvas;
  try {
    instance = new WebGLRenderer({ canvas, antialias: true, alpha: false });
  } catch (error) {
    console.warn("[three] WebGL is not available, showing the page without the 3D scene.", error);
    return false;
  }

  gsap.ticker.add(tick);
  threeSizes.on("resize", resize);
  resize();
  return true;
};

const getInstance = () => {
  if (!instance) throw new Error("Renderer not initialized");
  return instance;
};

const resize = () => {
  if (!instance) return;
  instance.setSize(threeSizes.width, threeSizes.height, false);
  instance.setPixelRatio(threeSizes.pixelRatio);
};

const tick = () => {
  const shouldBeVisible = !camera.instance.position.equals(emptyVector) && isActive;

  if (canvas && shouldBeVisible !== visible) {
    canvas.style.visibility = shouldBeVisible ? "visible" : "hidden";
    visible = shouldBeVisible;
  }

  if (!instance || !shouldBeVisible) return;

  if (sceneWeights.about > 0.001) {
    renderTarget.render();
  }

  instance.setClearColor(colors.dark);
  instance.render(scene.instance, camera.instance);
};

const compile = () => {
  compileScene(camera.instance, scene.instance);
  compileScene(camera.instance, renderTarget.scene);
};

const setIsActive = (value: boolean) => {
  isActive = value;
};

const compileScene = (camera: Camera, sceneToCompile: Scene) => {
  if (!instance) {
    console.error("Renderer not initialized");
    return;
  }

  const invisibleObjects: Object3D[] = [];
  const instancedWithOriginalCullState: [Object3D, boolean][] = [];

  sceneToCompile.traverse((child) => {
    if (child.visible === false) {
      invisibleObjects.push(child);
      child.visible = true;
    }

    if (child.frustumCulled === true) {
      instancedWithOriginalCullState.push([child, child.frustumCulled]);
      child.frustumCulled = false; // Ensure it's rendered
    }
  });

  instance.compile(sceneToCompile, camera);

  invisibleObjects.forEach((child) => (child.visible = false));
  instancedWithOriginalCullState.forEach(([child, originalState]) => {
    child.frustumCulled = originalState;
  });

  renderTarget.render();
};

const destroy = () => {
  if (!instance) return;
  instance.dispose();
  gsap.ticker.remove(tick);
  instance = null;
  visible = true;
};

export const renderer = { init, destroy, getInstance, compile, setIsActive };
