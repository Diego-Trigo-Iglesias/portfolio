/**
 * 3D scene (room + avatar), animations and assets are based on the original
 * portfolio by David Heckhoff (https://david-hckh.com), used under the terms of
 * its license (see /license.md). Attribution must be preserved.
 */
import * as THREE from "three";
import gsap from "gsap";
import { scene } from "../core/scene";
import { renderer } from "../core/renderer";
import { resources } from "../../utils/resources";
import { getRoomMaterial, getDesktopMaterial, getAvatarMaterial, setFaceFrame } from "../common/materials";
import { isFeatureEnabled } from "../../utils/features";
import { prefersReducedMotion } from "../../utils/motion";

import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";

let container: THREE.Group | null = null;
let mixer: THREE.AnimationMixer | null = null;
let ticker: (() => void) | null = null;
let blink: gsap.core.Tween | null = null;

const scheduleBlink = () => {
  blink = gsap.delayedCall(gsap.utils.random(2.5, 5.5), () => {
    setFaceFrame("closed");
    blink = gsap.delayedCall(0.12, () => {
      setFaceFrame("open");
      scheduleBlink();
    });
  });
};

/* ------------------------------------------------------------------ */
/*  Room — baked texture applied to every mesh (no lights)             */
/* ------------------------------------------------------------------ */
function setupRoom(group: THREE.Group) {
  const roomGltf = resources.items["room"] as GLTF | undefined;
  if (!roomGltf?.scene) return;

  const room = roomGltf.scene;
  room.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    // Shadow catcher is a helper plane — hide it (handled by baked map otherwise)
    if (child.name === "shadow-catcher") {
      child.visible = false;
      return;
    }

    if (child.name.startsWith("desktop-plane")) {
      child.material = getDesktopMaterial();
      return;
    }

    child.material = getRoomMaterial();
  });

  group.add(room);
}

/* ------------------------------------------------------------------ */
/*  Avatar — matcap materials by mesh name + idle animation            */
/* ------------------------------------------------------------------ */
function setupAvatar(group: THREE.Group) {
  const avatarGltf = resources.items["avatar"] as GLTF | undefined;
  if (!avatarGltf?.scene) return;

  const avatar = avatarGltf.scene;
  avatar.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    child.frustumCulled = false;
    const material = getAvatarMaterial(child.name);
    if (material) {
      child.material = material;
      child.renderOrder = child.name === "face" ? 25 : 24;
    }
  });

  group.add(avatar);

  // Animation — intro "wave" once, then settle into a looping "idle"
  if (avatarGltf.animations?.length) {
    mixer = new THREE.AnimationMixer(avatar);
    const clips = avatarGltf.animations;
    const idleClip = THREE.AnimationClip.findByName(clips, "idle") ?? clips[0]!;
    const waveClip = THREE.AnimationClip.findByName(clips, "wave");

    const playIdle = () => {
      const idle = mixer!.clipAction(idleClip);
      idle.reset().fadeIn(0.6).play();
    };

    if (prefersReducedMotion()) {
      mixer.clipAction(idleClip).play();
      mixer.update(0);
      mixer.timeScale = 0;
    } else if (isFeatureEnabled("introWave") && waveClip) {
      const wave = mixer.clipAction(waveClip);
      wave.setLoop(THREE.LoopOnce, 1);
      wave.clampWhenFinished = true;
      wave.play();

      const onFinished = () => {
        mixer?.removeEventListener("finished", onFinished);
        wave.fadeOut(0.6);
        playIdle();
      };
      mixer.addEventListener("finished", onFinished);
    } else {
      playIdle();
    }
  }
}

/* ================================================================== */
/*  Public API                                                         */
/* ================================================================== */
const init = () => {
  container = new THREE.Group();
  // Rotamos toda la escena 180° en Y para que el avatar mire hacia la
  // cámara (situada en Z+). El modelo original mira hacia -Z.
  container.rotation.y = Math.PI;
  scene.instance.add(container);

  setupRoom(container);
  setupAvatar(container);

  ticker = () => {
    if (mixer) {
      // Capped at 100 ms so that the pose does not jump after a pause.
      mixer.update(Math.min(gsap.ticker.deltaRatio(60) / 60, 0.1));
    }
  };
  gsap.ticker.add(ticker);
  if (!prefersReducedMotion()) scheduleBlink();

  renderer.compile();
};

const destroy = () => {
  blink?.kill();
  blink = null;
  if (ticker) {
    gsap.ticker.remove(ticker);
    ticker = null;
  }
  if (mixer) {
    mixer.stopAllAction();
    mixer = null;
  }
  if (container) {
    scene.instance.remove(container);
    container = null;
  }
};

export const objects = { init, destroy };
