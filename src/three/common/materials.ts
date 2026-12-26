import { MeshBasicMaterial, MeshMatcapMaterial, RepeatWrapping } from "three";
import { resources } from "../../utils/resources";

import type { Material, Texture } from "three";

/** Flat colours used when a texture could not be downloaded. */
const FALLBACK = {
  room: "#e8c79a",
  desktop: "#2d2e33",
  head: "#d99a73",
} as const;

const MATCAP_FALLBACK: Record<string, string> = {
  black: "#2d2e33",
  gray: "#8e9096",
  skin: "#eeb08c",
  white: "#f4f1ea",
};

/** Expression sheet: a 4x4 grid. The last row has open eyes and a mouth. */
const FACE_GRID = 4;
const FACE_FRAMES = { open: { column: 0, row: 3 }, closed: { column: 3, row: 3 } } as const;

export type FaceFrame = keyof typeof FACE_FRAMES;

const getTexture = (name: string): Texture | null => (resources.items[name] as Texture | undefined) ?? null;

const cache = new Map<string, Material>();

const cached = (key: string, create: () => Material): Material => {
  const existing = cache.get(key);
  if (existing) return existing;
  const material = create();
  cache.set(key, material);
  return material;
};

/** Baked (unlit) texture that follows the UVs exported in the glTF. */
const createBakedMaterial = (textureName: string, fallback: string): Material => {
  const texture = getTexture(textureName);
  if (!texture) return new MeshBasicMaterial({ color: fallback });
  texture.flipY = false;
  texture.needsUpdate = true;
  return new MeshBasicMaterial({ map: texture });
};

const createMatcapMaterial = (name: string): Material => {
  const texture = getTexture(`matcap-${name}`);
  if (!texture) return new MeshBasicMaterial({ color: MATCAP_FALLBACK[name] });
  return new MeshMatcapMaterial({ matcap: texture });
};

const createFaceMaterial = (): Material => {
  const texture = getTexture("face-texture");
  // Without the sheet the face overlay is simply not drawn.
  if (!texture) return new MeshBasicMaterial({ visible: false });
  texture.flipY = false;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(1 / FACE_GRID, 1 / FACE_GRID);
  texture.needsUpdate = true;
  setFaceFrame("open");
  return new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
};

export const setFaceFrame = (frame: FaceFrame) => {
  const { column, row } = FACE_FRAMES[frame];
  getTexture("face-texture")?.offset.set(column / FACE_GRID, row / FACE_GRID);
};

export const getRoomMaterial = () => cached("room", () => createBakedMaterial("room-texture", FALLBACK.room));

export const getDesktopMaterial = () =>
  cached("desktop", () => createBakedMaterial("desktops-texture", FALLBACK.desktop));

/** Avatar materials, selected by mesh name. */
export const getAvatarMaterial = (meshName: string): Material | null => {
  // head.webp is a baked atlas (face, hair and ears), not a matcap.
  if (meshName === "head") return cached("head", () => createBakedMaterial("head-texture", FALLBACK.head));
  if (meshName === "face") return cached("face", createFaceMaterial);
  if (meshName in MATCAP_FALLBACK) return cached(meshName, () => createMatcapMaterial(meshName));
  return null;
};
