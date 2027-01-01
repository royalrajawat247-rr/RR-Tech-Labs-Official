import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  SMOOTHNESS_SCENES,
  type SmoothnessSceneId,
  type SpeedMultiplier,
} from '../utils/projectEstimator';
import { disposeObject3D } from '../three/models';
import {
  buildSmoothnessScene,
  type SmoothnessAnimateFn,
} from '../three/commercialProducts';
import {
  buildStudioRoom,
  STUDIO_FLOOR_Y,
  type BuiltStudioRoom,
} from '../three/studioRooms';
import {
  clampLightingIntensity,
  getStudioEnvPreset,
  LIGHTING_INTENSITY_DEFAULT,
  type StudioEnvId,
} from '../utils/studioLighting';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareGl,
} from '../three/webglSupport';

interface SmoothnessPrismCanvasProps {
  sceneId: SmoothnessSceneId;
  autoSpin: boolean;
  speedMultiplier: SpeedMultiplier;
  lightingIntensity?: number;
  studioEnvId?: StudioEnvId;
  onRotationChange?: (degX: number, degY: number) => void;
  captureRef?: React.MutableRefObject<(() => string | null) | null>;
}

const MIN_ZOOM_DIST = 2.65;
const MAX_ZOOM_DIST = 5.4;
const DEFAULT_ZOOM_DIST = 3.95;
const PRODUCT_TARGET_Y = STUDIO_FLOOR_Y + 0.86;

function applyLiveLighting(
  st: {
    renderer: THREE.WebGLRenderer;
    hemi: THREE.HemisphereLight;
    keyLight: THREE.DirectionalLight;
    rimLight: THREE.DirectionalLight;
    fillLight: THREE.DirectionalLight;
    scene: THREE.Scene;
    room: BuiltStudioRoom | null;
  },
  sceneId: SmoothnessSceneId,
  studioEnvId: StudioEnvId,
  lightingIntensity: number
) {
  const spec =
    SMOOTHNESS_SCENES.find((s) => s.id === sceneId) || SMOOTHNESS_SCENES[0];
  const preset = getStudioEnvPreset(studioEnvId);
  const gain = clampLightingIntensity(lightingIntensity);

  st.renderer.toneMappingExposure = preset.exposure * (0.68 + gain * 0.32);
  st.hemi.color.set(preset.hemiSkyHex);
  st.hemi.groundColor.set(preset.hemiGroundHex);
  st.hemi.intensity = preset.hemiIntensity * gain;

  const modelKey = new THREE.Color(spec.keyLightHex);
  const envKey = new THREE.Color(preset.keyTintHex);
  st.keyLight.color.copy(modelKey).lerp(envKey, preset.keyTintMix);
  st.keyLight.intensity = preset.keyIntensity * gain;

  st.rimLight.color.set(preset.rimColorHex);
  st.rimLight.intensity = preset.rimIntensity * gain;

  st.fillLight.color.set(preset.fillColorHex);
  st.fillLight.intensity = preset.fillIntensity * gain;

  st.scene.environmentIntensity = preset.envMapIntensity * (0.65 + gain * 0.35);

  if (st.room) {
    st.room.contactShadowMat.opacity = preset.shadowOpacity * Math.min(1.25, 0.72 + gain * 0.28);
  }
}

/**
 * Real 3D architectural studio stage featuring 4 completely distinct 3D rooms
 * (Studio Daylight, Obsidian Rim, Warm Atelier, Cobalt Lab) with textured floors,
 * walls, light rigs, fog, PMREM reflection maps, grounded contact shadows, and
 * 10 high-detail commercial PBR 3D product models.
 */
export function SmoothnessPrismCanvas({
  sceneId,
  autoSpin,
  speedMultiplier,
  lightingIntensity = LIGHTING_INTENSITY_DEFAULT,
  studioEnvId = 'studio-daylight',
  onRotationChange,
  captureRef,
}: SmoothnessPrismCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [mountReady, setMountReady] = useState(false);

  useEffect(() => {
    const el = mountRef.current;
    if (!el || mountReady) return;
    if (typeof IntersectionObserver === 'undefined') {
      setMountReady(true);
      return;
    }
    const checkBounds = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 360 && rect.bottom > -360) {
        setMountReady(true);
        return true;
      }
      return false;
    };
    if (checkBounds()) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMountReady(true);
          io.disconnect();
        }
      },
      { rootMargin: '320px', threshold: 0.01 }
    );
    io.observe(el);

    const onScroll = () => {
      if (checkBounds()) {
        window.removeEventListener('scroll', onScroll);
        io.disconnect();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const fallbackTimer = window.setTimeout(() => setMountReady(true), 750);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(fallbackTimer);
    };
  }, [mountReady]);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDistRef = useRef<number | null>(null);

  const controlRef = useRef({
    rx: 0.28, // camera elevation angle (radians)
    ry: 0.48, // product turntable yaw (radians)
    vx: 0,
    vy: 0,
    zoomDist: DEFAULT_ZOOM_DIST,
    targetZoomDist: DEFAULT_ZOOM_DIST,
    dragging: false,
    autoSpin,
    speedMultiplier,
  });
  controlRef.current.autoSpin = autoSpin;
  controlRef.current.speedMultiplier = speedMultiplier;

  const onRotationChangeRef = useRef(onRotationChange);
  onRotationChangeRef.current = onRotationChange;

  const stageRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    pmrem: THREE.PMREMGenerator;
    hemi: THREE.HemisphereLight;
    keyLight: THREE.DirectionalLight;
    rimLight: THREE.DirectionalLight;
    fillLight: THREE.DirectionalLight;
    room: BuiltStudioRoom | null;
    envTex: THREE.Texture | null;
    envCache: Map<StudioEnvId, THREE.Texture>;
    activeGroup: THREE.Group | null;
    isSoftwareGl: boolean;
    maxAnisotropy: number;
    renderFrame: () => void;
    requestStaticFrame: () => void;
  } | null>(null);

  const swapRoom = (
    st: NonNullable<typeof stageRef.current>,
    envId: StudioEnvId
  ) => {
    if (st.room) {
      st.scene.remove(st.room.group);
      st.room.dispose();
      st.room = null;
    }

    const nextRoom = buildStudioRoom(envId, st.isSoftwareGl, st.maxAnisotropy);
    st.scene.add(nextRoom.group);
    st.scene.background = nextRoom.skyColor;
    st.scene.fog = nextRoom.fog;
    st.room = nextRoom;

    let cachedEnv = st.envCache.get(envId);
    if (!cachedEnv) {
      const rt = st.pmrem.fromScene(nextRoom.envScene, 0.04);
      cachedEnv = rt.texture;
      st.envCache.set(envId, cachedEnv);
    }
    st.scene.environment = cachedEnv;
    st.envTex = cachedEnv;
  };

  // Initialize Three.js WebGL stage once scrolled near viewport
  useEffect(() => {
    if (!mountReady) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 256;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(width, height, isSoftwareGl, false);
    } catch {
      return;
    }

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 45);
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x64748b, 1.0);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(3.6, 5.2, 4.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 3.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }

    const rimLight = new THREE.DirectionalLight(0xe0f2fe, 1.5);
    rimLight.position.set(-3.8, 2.8, -3.5);

    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 1.0);
    fillLight.position.set(3.2, 1.4, -2.6);

    scene.add(hemi, keyLight, rimLight, fillLight);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy?.() || 4;
    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const st: NonNullable<typeof stageRef.current> = {
      scene,
      camera,
      renderer,
      pmrem,
      hemi,
      keyLight,
      rimLight,
      fillLight,
      room: null,
      envTex: null,
      envCache: new Map(),
      activeGroup: null,
      isSoftwareGl,
      maxAnisotropy,
      renderFrame,
      requestStaticFrame: renderFrame,
    };
    stageRef.current = st;

    // Build initial real 3D studio room + initial commercial product model
    swapRoom(st, studioEnvId);

    const initialGroup = buildSmoothnessScene(sceneId, isSoftwareGl, maxAnisotropy);
    initialGroup.position.y += STUDIO_FLOOR_Y;
    initialGroup.rotation.y = controlRef.current.ry;
    scene.add(initialGroup);
    st.activeGroup = initialGroup;

    applyLiveLighting(st, sceneId, studioEnvId, lightingIntensity);

    if (captureRef) {
      captureRef.current = () => {
        const current = stageRef.current;
        if (!current) return null;
        current.renderFrame();
        try {
          return current.renderer.domElement.toDataURL('image/png');
        } catch {
          return null;
        }
      };
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const timerState = { id: 0, cancelled: false };
    let rafId = 0;
    let inView = false;
    let loopActive = false;
    const startTime = performance.now();
    let lastTime = startTime;
    let lastEmit = 0;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const shouldRun = () =>
      !timerState.cancelled && inView && !document.hidden;

    const tick = () => {
      if (!shouldRun()) {
        loopActive = false;
        return;
      }

      const current = stageRef.current;
      if (!current) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const ctrl = controlRef.current;
      const reduced = Boolean(mq?.matches);
      const effSpeed = reduced ? 0 : ctrl.speedMultiplier;

      // Exponential zoom damping inside studio room
      const zoomFactor = 1 - Math.exp(-10 * dt);
      ctrl.zoomDist += (ctrl.targetZoomDist - ctrl.zoomDist) * zoomFactor;

      if (!ctrl.dragging) {
        ctrl.rx += ctrl.vx;
        ctrl.ry += ctrl.vy;
        ctrl.vx *= 0.91;
        ctrl.vy *= 0.91;
        ctrl.rx = Math.max(0.06, Math.min(1.08, ctrl.rx));
        if (ctrl.autoSpin && !reduced) {
          ctrl.ry += dt * 0.44 * effSpeed;
        }
      }

      // Orbit camera vertically over the horizontal floor so room walls stay upright
      const cosE = Math.cos(ctrl.rx);
      const sinE = Math.sin(ctrl.rx);
      camera.position.set(0, PRODUCT_TARGET_Y + sinE * ctrl.zoomDist, cosE * ctrl.zoomDist);
      camera.lookAt(0, PRODUCT_TARGET_Y - 0.08, 0);

      if (current.activeGroup) {
        current.activeGroup.rotation.y = ctrl.ry;
        const animateFn = current.activeGroup.userData.animate as
          | SmoothnessAnimateFn
          | undefined;
        if (animateFn && !reduced) {
          animateFn(elapsed, dt, ctrl.autoSpin ? effSpeed : 0.35 * effSpeed);
        }
      }

      if (onRotationChangeRef.current && now - lastEmit > 120) {
        lastEmit = now;
        const degX = Math.round((ctrl.rx * 180) / Math.PI);
        const degY = Math.round((((ctrl.ry * 180) / Math.PI) % 360 + 360) % 360);
        onRotationChangeRef.current(degX, degY);
      }

      renderFrame();

      if (isSoftwareGl) {
        afterDraw(renderer, tick, timerState);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const ensureRunning = () => {
      if (!shouldRun() || loopActive) return;
      loopActive = true;
      lastTime = performance.now();
      tick();
    };

    st.requestStaticFrame = () => {
      if (inView) renderFrame();
      ensureRunning();
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const ctrl = controlRef.current;
      ctrl.targetZoomDist = Math.max(
        MIN_ZOOM_DIST,
        Math.min(MAX_ZOOM_DIST, ctrl.targetZoomDist + e.deltaY * 0.0028)
      );
      ensureRunning();
    };
    container.addEventListener('wheel', onWheel, { passive: false });

    const onVisibility = () => {
      if (!document.hidden) ensureRunning();
    };
    document.addEventListener('visibilitychange', onVisibility);
    mq?.addEventListener?.('change', onVisibility);

    const checkInView = () => {
      const rect = container.getBoundingClientRect();
      const visible = rect.top < window.innerHeight + 220 && rect.bottom > -220;
      if (visible && !inView) {
        inView = true;
        renderFrame();
        ensureRunning();
      } else if (!visible) {
        inView = false;
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              if (inView) ensureRunning();
            },
            { threshold: 0.02, rootMargin: '200px' }
          )
        : null;
    io?.observe(container);
    window.addEventListener('scroll', checkInView, { passive: true });
    checkInView();

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (inView) renderFrame();
    });
    ro.observe(container);

    if (!io) {
      inView = true;
      renderFrame();
      ensureRunning();
    }

    return () => {
      timerState.cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerState.id);
      container.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', checkInView);
      mq?.removeEventListener?.('change', onVisibility);
      io?.disconnect();
      ro.disconnect();
      if (captureRef) captureRef.current = null;
      if (stageRef.current?.activeGroup) {
        disposeObject3D(stageRef.current.activeGroup);
      }
      if (stageRef.current?.room) {
        stageRef.current.room.dispose();
      }
      stageRef.current?.envCache.forEach((tex) => tex.dispose());
      stageRef.current?.envCache.clear();
      pmrem.dispose();
      renderer.dispose();
      stageRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mountReady]);

  // Swap commercial 3D product model on sceneId change
  useEffect(() => {
    const st = stageRef.current;
    if (!st) return;

    if (st.activeGroup) {
      st.scene.remove(st.activeGroup);
      disposeObject3D(st.activeGroup);
    }

    const nextGroup = buildSmoothnessScene(sceneId, st.isSoftwareGl, st.maxAnisotropy);
    nextGroup.position.y += STUDIO_FLOOR_Y;
    nextGroup.rotation.y = controlRef.current.ry;
    st.scene.add(nextGroup);
    st.activeGroup = nextGroup;
    applyLiveLighting(st, sceneId, studioEnvId, lightingIntensity);
    st.requestStaticFrame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneId]);

  // Swap entire 3D studio room architecture, floor, skybox, fog & PMREM reflections
  useEffect(() => {
    const st = stageRef.current;
    if (!st) return;
    swapRoom(st, studioEnvId);
    applyLiveLighting(st, sceneId, studioEnvId, lightingIntensity);
    st.requestStaticFrame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studioEnvId]);

  // Live lighting intensity slider update (zero rebuild)
  useEffect(() => {
    const st = stageRef.current;
    if (!st) return;
    applyLiveLighting(st, sceneId, studioEnvId, lightingIntensity);
    st.requestStaticFrame();
  }, [sceneId, studioEnvId, lightingIntensity]);

  const computePinchDistance = () => {
    const pts = Array.from(pointersRef.current.values());
    if (pts.length < 2) return null;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  };

  return (
    <div
      ref={mountRef}
      data-testid="smoothness-prism-canvas"
      data-scene={sceneId}
      data-active-model={sceneId}
      data-studio-env={studioEnvId}
      role="img"
      aria-label={`Interactive 3D commercial product model: ${sceneId} in ${studioEnvId}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointersRef.current.size === 2) {
          pinchDistRef.current = computePinchDistance();
          controlRef.current.dragging = false;
        } else {
          controlRef.current.dragging = true;
          setIsDragging(true);
        }
      }}
      onPointerMove={(e) => {
        const prev = pointersRef.current.get(e.pointerId);
        if (!prev) return;
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;
        pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (pointersRef.current.size >= 2) {
          const dist = computePinchDistance();
          if (dist && pinchDistRef.current) {
            const delta = pinchDistRef.current - dist;
            controlRef.current.targetZoomDist = Math.max(
              MIN_ZOOM_DIST,
              Math.min(MAX_ZOOM_DIST, controlRef.current.targetZoomDist + delta * 0.012)
            );
          }
          pinchDistRef.current = dist;
          return;
        }

        if (!controlRef.current.dragging) return;
        controlRef.current.ry += dx * 0.014;
        controlRef.current.rx = Math.max(
          0.06,
          Math.min(1.08, controlRef.current.rx + dy * 0.009)
        );
        controlRef.current.vy = dx * 0.005;
        controlRef.current.vx = dy * 0.003;
      }}
      onPointerUp={(e) => {
        pointersRef.current.delete(e.pointerId);
        if (pointersRef.current.size < 2) pinchDistRef.current = null;
        if (pointersRef.current.size === 0) {
          controlRef.current.dragging = false;
          setIsDragging(false);
        }
      }}
      onPointerCancel={(e) => {
        pointersRef.current.delete(e.pointerId);
        pinchDistRef.current = null;
        if (pointersRef.current.size === 0) {
          controlRef.current.dragging = false;
          setIsDragging(false);
        }
      }}
      style={{ touchAction: 'none' }}
      className={`w-full h-[256px] rounded-xl border border-white/15 bg-black overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    />
  );
}
