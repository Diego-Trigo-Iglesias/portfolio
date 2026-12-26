import { SRGBColorSpace, TextureLoader } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import EventEmitter from "./EventEmitter";
import { sources } from "../sources";

import type { Texture } from "three";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { Source } from "../sources";

type Resource = Texture | GLTF;

class Resources extends EventEmitter<{ ready: void }> {
  isReady = false;
  /** Only holds resources that did load; consumers must handle a missing one. */
  items: Partial<Record<string, Resource>> = {};
  failed = new Set<string>();

  private gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  private textureLoader = new TextureLoader();

  async startLoading() {
    await Promise.all(sources.map((source) => this.load(source)));
    this.isReady = true;
    this.emit("ready");
  }

  private async load(source: Source) {
    try {
      if (source.type === "gltfModel") {
        this.items[source.name] = await this.gltfLoader.loadAsync(source.path);
        return;
      }
      const texture = await this.textureLoader.loadAsync(source.path);
      texture.colorSpace = SRGBColorSpace;
      this.items[source.name] = texture;
    } catch (error) {
      this.failed.add(source.name);
      console.error(`[resources] Could not load ${source.path}`, error);
    }
  }
}

export const resources = new Resources();
void resources.startLoading();
