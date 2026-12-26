import type { SceneKey } from "./types";

export const points = {
  landscape: {
    hero: {
      // Off-centre so that the name on the left never covers the avatar.
      position: { x: -2.4, y: 6, z: 10.5 },
      focus: { x: -2.4, y: 3, z: 0 },
    },
    "about-1": {
      position: { x: 0, y: 4.8, z: 14.6 },
      focus: { x: 0, y: 2.7, z: 6 },
    },
    "about-2": {
      position: { x: 0, y: 4.8, z: 14.6 },
      focus: { x: 0, y: 2.7, z: 6 },
    },
  },
  portrait: {
    hero: {
      position: { x: 0, y: 6.8, z: 14.5 },
      focus: { x: 0, y: 4, z: 0 },
    },
    "about-1": {
      position: { x: 0, y: 4.75, z: 19.5 },
      focus: { x: 0, y: 0.8, z: 6 },
    },
    "about-2": {
      position: { x: 0, y: 4.75, z: 19.5 },
      focus: { x: 0, y: 0.8, z: 6 },
    },
  },
} as const satisfies Record<
  "landscape" | "portrait",
  Partial<
    Record<
      SceneKey,
      {
        position: { x: number; y: number; z: number };
        focus: { x: number; y: number; z: number };
      }
    >
  >
>;
