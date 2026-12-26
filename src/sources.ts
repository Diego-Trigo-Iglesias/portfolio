import { asset } from "./utils/paths";

export type Source = { name: string; type: "gltfModel" | "texture"; path: string };

export const sources: readonly Source[] = [
  // Models
  { name: "room", type: "gltfModel", path: asset("models/room.glb") },
  { name: "avatar", type: "gltfModel", path: asset("models/avatar.glb") },

  // Baked textures (room, screens and head)
  { name: "room-texture", type: "texture", path: asset("textures/room.webp") },
  { name: "desktops-texture", type: "texture", path: asset("textures/desktops.webp") },
  { name: "head-texture", type: "texture", path: asset("textures/head.webp") },

  // Avatar matcaps and expression sheet
  { name: "matcap-black", type: "texture", path: asset("textures/matcap-black.webp") },
  { name: "matcap-gray", type: "texture", path: asset("textures/matcap-gray.webp") },
  { name: "matcap-skin", type: "texture", path: asset("textures/matcap-skin.webp") },
  { name: "matcap-white", type: "texture", path: asset("textures/matcap-white.webp") },
  { name: "face-texture", type: "texture", path: asset("textures/face-spritesheet.webp") },
];
