import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function getCappedPixelRatio(isSoftwareGl: boolean): number {
  if (isSoftwareGl || typeof window === 'undefined') return 1;
  return Math.min(window.devicePixelRatio || 1, 1.5);
}

export function createStudioRenderer(
  width: number,
  height: number,
  isSoftwareGl: boolean,
  alpha = false
): THREE.WebGLRenderer {
  const dpr = getCappedPixelRatio(isSoftwareGl);
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.88;
  renderer.setPixelRatio(dpr);
  renderer.setSize(Math.max(1, width), Math.max(1, height));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return renderer;
}

export interface StudioBloomComposer {
  composer: EffectComposer;
  bloomPass: UnrealBloomPass;
}

export function createBloomComposer(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  width: number,
  height: number,
  isSoftwareGl: boolean,
  strength = 0.15
): StudioBloomComposer | null {
  if (isSoftwareGl) return null;
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(getCappedPixelRatio(isSoftwareGl));
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), strength, 0.24, 0.85);
  composer.addPass(bloomPass);
  return { composer, bloomPass };
}

export function afterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  timerState: { id: number; cancelled: boolean }
): void {
  if (timerState.cancelled) return;
  const gl = renderer.getContext() as WebGL2RenderingContext;
  if (typeof gl.fenceSync !== 'function') {
    timerState.id = window.setTimeout(() => {
      if (!timerState.cancelled) cb();
    }, 80);
    return;
  }
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    if (timerState.cancelled) {
      if (sync) gl.deleteSync(sync);
      return;
    }
    const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
    if (status === gl.UNSIGNALED) {
      timerState.id = window.setTimeout(poll, 5);
    } else {
      if (sync) gl.deleteSync(sync);
      timerState.id = window.setTimeout(() => {
        if (!timerState.cancelled) cb();
      }, 80);
    }
  };
  timerState.id = window.setTimeout(poll, 5);
}

export function createBrushedMetalTexture(): THREE.CanvasTexture | THREE.Texture {
  if (typeof document === 'undefined') {
    return new THREE.Texture();
  }
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 108 + Math.floor(Math.sin(y * 0.75) * 18 + ((y * 37) % 26));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}
