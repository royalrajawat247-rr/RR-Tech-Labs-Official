import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  SMOOTHNESS_SCENES,
  type SmoothnessSceneId,
  type SpeedMultiplier,
} from '../utils/projectEstimator';
import { disposeObject3D } from '../three/models';
import {
  buildSmoothnessScene,
  createAmbientDepthBackdrop,
  type AmbientBackdropController,
  type SmoothnessAnimateFn,
} from '../three/smoothnessScenes';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareGl,
} from '../three/webglSupport';

interface SmoothnessPrismCanvasProps {
  sceneId: SmoothnessSceneId;
  autoSpin: boolean;
  speedMultiplier: SpeedMultiplier;
  onRotationChange?: (degX: number, degY: number) => void;
  captureRef?: React.MutableRefObject<(() => string | null) | null>;
}

/**
 * Interactive touch-draggable 3D WebGL stage inside an AMOLED black dark studio.
 * Swaps both the sculpted foreground 3D object and its rotating multi-color ambient
 * depth background across 6 distinct scenes. Caps devicePixelRatio at 1.5 and
 * pauses automatically on document.hidden, off-screen intersection, or prefers-reduced-motion.
 */
export function SmoothnessPrismCanvas({
  sceneId,
  autoSpin,
  speedMultiplier,
  onRotationChange,
  captureRef,
}: SmoothnessPrismCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const controlRef = useRef({
    rx: 0.24,
    ry: 0.45,
    vx: 0,
    vy: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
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
    backdrop: AmbientBackdropController;
    activeGroup: THREE.Group | null;
    isSoftwareGl: boolean;
    renderFrame: () => void;
  } | null>(null);

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 230;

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

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#000000');

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.2, 4.15);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x090b12, 0.9);
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(3.5, 4.5, 4);
    const rim = new THREE.DirectionalLight(0xc084fc, 1.6);
    rim.position.set(-3.5, 1.8, -3.5);
    scene.add(hemi, key, rim);

    const initialSpec =
      SMOOTHNESS_SCENES.find((s) => s.id === sceneId) || SMOOTHNESS_SCENES[0];
    const backdrop = createAmbientDepthBackdrop(initialSpec);
    scene.add(backdrop.mesh);

    const initialGroup = buildSmoothnessScene(sceneId, isSoftwareGl);
    scene.add(initialGroup);

    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    stageRef.current = {
      scene,
      camera,
      renderer,
      backdrop,
      activeGroup: initialGroup,
      isSoftwareGl,
      renderFrame,
    };

    if (captureRef) {
      captureRef.current = () => {
        const st = stageRef.current;
        if (!st) return null;
        st.renderFrame();
        try {
          return st.renderer.domElement.toDataURL('image/png');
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
    let inView = true;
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

      const st = stageRef.current;
      if (!st) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const ctrl = controlRef.current;
      const reduced = Boolean(mq?.matches);
      const effSpeed = reduced ? 0 : ctrl.speedMultiplier;

      if (!reduced) {
        st.backdrop.update(elapsed * Math.max(0.4, effSpeed * 0.75));
      }

      if (!ctrl.dragging) {
        ctrl.rx += ctrl.vx;
        ctrl.ry += ctrl.vy;
        ctrl.vx *= 0.91;
        ctrl.vy *= 0.91;
        ctrl.rx = Math.max(-1.05, Math.min(1.05, ctrl.rx));
        if (ctrl.autoSpin && !reduced) {
          ctrl.ry += dt * 0.55 * effSpeed;
        }
      }

      if (st.activeGroup) {
        st.activeGroup.rotation.x = ctrl.rx;
        st.activeGroup.rotation.y = ctrl.ry;
        const animateFn = st.activeGroup.userData.animate as
          | SmoothnessAnimateFn
          | undefined;
        if (animateFn && !reduced) {
          animateFn(elapsed, dt, ctrl.autoSpin ? effSpeed : 0.25 * effSpeed);
        }
      }

      if (onRotationChangeRef.current && now - lastEmit > 120) {
        lastEmit = now;
        const degX = Math.round(((ctrl.rx * 180) / Math.PI) % 360);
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

    const onVisibility = () => {
      if (!document.hidden) {
        ensureRunning();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    mq?.addEventListener?.('change', onVisibility);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              if (inView) ensureRunning();
            },
            { threshold: 0.05 }
          )
        : null;
    io?.observe(container);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderFrame();
    });
    ro.observe(container);

    renderFrame();
    ensureRunning();

    return () => {
      timerState.cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerState.id);
      document.removeEventListener('visibilitychange', onVisibility);
      mq?.removeEventListener?.('change', onVisibility);
      io?.disconnect();
      ro.disconnect();
      if (captureRef) captureRef.current = null;
      if (stageRef.current?.activeGroup) {
        disposeObject3D(stageRef.current.activeGroup);
      }
      backdrop.mesh.geometry.dispose();
      backdrop.material.dispose();
      envTex.dispose();
      renderer.dispose();
      stageRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap sculpted 3D scene + ambient multi-color background cleanly on sceneId change
  useEffect(() => {
    const st = stageRef.current;
    if (!st) return;

    const spec =
      SMOOTHNESS_SCENES.find((s) => s.id === sceneId) || SMOOTHNESS_SCENES[0];
    st.backdrop.setColors(spec);

    if (st.activeGroup) {
      st.scene.remove(st.activeGroup);
      disposeObject3D(st.activeGroup);
    }

    const nextGroup = buildSmoothnessScene(sceneId, st.isSoftwareGl);
    nextGroup.rotation.x = controlRef.current.rx;
    nextGroup.rotation.y = controlRef.current.ry;
    st.scene.add(nextGroup);
    st.activeGroup = nextGroup;
    st.renderFrame();
  }, [sceneId]);

  return (
    <div
      ref={mountRef}
      data-testid="smoothness-prism-canvas"
      data-scene={sceneId}
      role="img"
      aria-label={`Interactive 3D smoothness scene: ${sceneId}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        controlRef.current.dragging = true;
        controlRef.current.lastX = e.clientX;
        controlRef.current.lastY = e.clientY;
        setIsDragging(true);
      }}
      onPointerMove={(e) => {
        if (!controlRef.current.dragging) return;
        const dx = e.clientX - controlRef.current.lastX;
        const dy = e.clientY - controlRef.current.lastY;
        controlRef.current.lastX = e.clientX;
        controlRef.current.lastY = e.clientY;
        controlRef.current.ry += dx * 0.014;
        controlRef.current.rx = Math.max(
          -1.05,
          Math.min(1.05, controlRef.current.rx + dy * 0.012)
        );
        controlRef.current.vy = dx * 0.005;
        controlRef.current.vx = dy * 0.004;
      }}
      onPointerUp={() => {
        controlRef.current.dragging = false;
        setIsDragging(false);
      }}
      onPointerCancel={() => {
        controlRef.current.dragging = false;
        setIsDragging(false);
      }}
      style={{ touchAction: 'none' }}
      className={`w-full h-[230px] rounded-xl border border-white/15 bg-black overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    />
  );
}
