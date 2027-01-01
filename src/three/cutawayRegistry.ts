import type * as THREE from 'three';

export interface CutawayCameraPose {
  position: [number, number, number];
  target: [number, number, number];
}

export interface CutawayEquipmentTarget {
  id: string;
  labelEn: string;
  labelHi: string;
  cameraPosition: [number, number, number];
  target: [number, number, number];
}

export interface CutawayBuiltScene {
  root: THREE.Group;
  defaultCamera: CutawayCameraPose;
  focusTargets: CutawayEquipmentTarget[];
  /** Optional subtle ambient animation hook (zero allocations). */
  animate?: (elapsed: number, dt: number) => void;
  /** Disposes scene-owned geometries, materials, and textures. */
  dispose: () => void;
}

export interface CutawaySceneMeta {
  id: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  builder: (isSoftwareGl: boolean, maxAnisotropy: number) => CutawayBuiltScene;
}

/**
 * Reusable registry mapping any future isometric cutaway reference photo into its
 * own interactive, orbitable, close-up zoomable 3D architectural scene.
 */
export function registerCutawayTargets(
  object: THREE.Object3D,
  focusId: string
): void {
  object.traverse((child) => {
    child.userData.focusId = focusId;
  });
}
