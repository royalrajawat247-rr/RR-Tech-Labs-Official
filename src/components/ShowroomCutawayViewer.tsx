import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Camera, Compass, Maximize2, RotateCcw } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import type { CutawayBuiltScene, CutawayEquipmentTarget } from '../three/cutawayRegistry';
import { buildElectronicsShowroomCutaway } from '../three/cutaways/electronicsShowroomCutaway';
import { afterDraw, detectSoftwareGl, getCappedPixelRatio } from '../three/webglSupport';

interface ShowroomCutawayViewerProps {
  lang: LanguageCode;
  /** Reusable cutaway scene builder from cutawayRegistry.ts */
  sceneBuilder?: (isSoftwareGl: boolean, maxAnisotropy: number) => CutawayBuiltScene;
  titleEn?: string;
  titleHi?: string;
  sceneId?: string;
}

export function ShowroomCutawayViewer({
  lang,
  sceneBuilder = buildElectronicsShowroomCutaway,
  titleEn = '3D Isometric Electronics & Mobile Showroom',
  titleHi = '3D आइसोमेट्रिक इलेक्ट्रॉनिक्स व मोबाइल शोरूम',
  sceneId = 'electronics-showroom-cutaway',
}: ShowroomCutawayViewerProps) {
  const isHi = lang === 'hi';
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeFocus, setActiveFocus] = useState<string>('overview');
  const [targets, setTargets] = useState<CutawayEquipmentTarget[]>([]);
  const [zoomPct, setZoomPct] = useState<number>(100);
  const [mountReady, setMountReady] = useState<boolean>(false);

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
    const fallbackTimer = window.setTimeout(() => setMountReady(true), 950);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(fallbackTimer);
    };
  }, [mountReady]);

  const controlsApiRef = useRef<{
    focusOn: (id: string) => void;
    resetView: () => void;
    capturePng: () => string | null;
  } | null>(null);

  useEffect(() => {
    if (!mountReady) return;
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: isSoftwareGl ? 'default' : 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch {
      return;
    }

    const baseDpr = getCappedPixelRatio(isSoftwareGl);
    renderer.setPixelRatio(baseDpr);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (ev: Event) => ev.preventDefault();
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    // Warm-grey architectural concrete gallery atmosphere
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#9f9991');
    scene.fog = new THREE.Fog('#9f9991', 16.5, 36);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.44;
    roomEnv.dispose();

    // Soft upper-right natural window key light + cool shadow bounce
    const hemi = new THREE.HemisphereLight(0xfff6e8, 0x736d65, 0.62);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xffeed6, 2.05);
    sunKey.position.set(8.2, 9.6, -2.6);
    if (!isSoftwareGl) {
      sunKey.castShadow = true;
      sunKey.shadow.mapSize.set(2048, 2048);
      sunKey.shadow.camera.near = 1;
      sunKey.shadow.camera.far = 30;
      const d = 6.8;
      sunKey.shadow.camera.left = -d;
      sunKey.shadow.camera.right = d;
      sunKey.shadow.camera.top = d;
      sunKey.shadow.camera.bottom = -d;
      sunKey.shadow.bias = -0.0004;
      sunKey.shadow.normalBias = 0.024;
      sunKey.shadow.radius = 2.4;
    }
    scene.add(sunKey);

    const coolFill = new THREE.DirectionalLight(0xcddbf0, 0.48);
    coolFill.position.set(-6.4, 4.4, 6.4);
    scene.add(coolFill);

    const rimLight = new THREE.DirectionalLight(0xfff4e2, 0.32);
    rimLight.position.set(-3.6, 5.8, -7.6);
    scene.add(rimLight);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy?.() || 4;
    const built = sceneBuilder(isSoftwareGl, maxAnisotropy);
    scene.add(built.root);
    setTargets(built.focusTargets);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 70);
    camera.position.set(...built.defaultCamera.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...built.defaultCamera.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.minDistance = 1.6;
    controls.maxDistance = 16.5;
    controls.minPolarAngle = 0.14;
    controls.maxPolarAngle = Math.PI * 0.475;
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.9;
    controls.update();

    const goal = {
      active: false,
      pos: new THREE.Vector3(...built.defaultCamera.position),
      target: new THREE.Vector3(...built.defaultCamera.target),
    };
    const defaultDist = goal.pos.distanceTo(goal.target);

    const startCameraTransition = (
      posArr: [number, number, number],
      targetArr: [number, number, number],
      id: string
    ) => {
      goal.pos.set(posArr[0], posArr[1], posArr[2]);
      goal.target.set(targetArr[0], targetArr[1], targetArr[2]);
      goal.active = true;
      setActiveFocus(id);
      ensureRunning();
    };

    const cancelTransition = () => {
      goal.active = false;
    };
    controls.addEventListener('start', cancelTransition);

    // Direct single click / tap (when not dragging) zooms straight onto the clicked zone
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    let downTime = 0;

    const handleFocusPick = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(built.root, true);
      for (const hit of hits) {
        const fid = hit.object.userData?.focusId as string | undefined;
        if (fid) {
          const match = built.focusTargets.find((t) => t.id === fid);
          if (match) {
            startCameraTransition(match.cameraPosition, match.target, match.id);
            return;
          }
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
      downTime = performance.now();
    };
    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      const elapsedMs = performance.now() - downTime;
      if (moved < 6 && elapsedMs < 380) {
        handleFocusPick(e.clientX, e.clientY);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const timerState = { id: 0, cancelled: false };
    let rafId = 0;
    let inView = false;
    let loopActive = false;
    let currentDpr = baseDpr;
    let lastEmit = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    const shouldRun = () => !timerState.cancelled && inView && !document.hidden;
    const renderFrame = () => renderer.render(scene, camera);

    const tick = () => {
      if (!shouldRun()) {
        loopActive = false;
        return;
      }
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      if (goal.active) {
        if (isSoftwareGl) {
          camera.position.copy(goal.pos);
          controls.target.copy(goal.target);
          goal.active = false;
        } else {
          const alpha = 1 - Math.exp(-7.5 * dt);
          camera.position.lerp(goal.pos, alpha);
          controls.target.lerp(goal.target, alpha);
          if (
            camera.position.distanceTo(goal.pos) < 0.025 &&
            controls.target.distanceTo(goal.target) < 0.025
          ) {
            camera.position.copy(goal.pos);
            controls.target.copy(goal.target);
            goal.active = false;
          }
        }
      }

      controls.update();

      if (!isSoftwareGl) {
        const dist = camera.position.distanceTo(controls.target);
        const wantDpr = dist < 3.6 ? Math.min(window.devicePixelRatio || 1, 2) : baseDpr;
        if (Math.abs(wantDpr - currentDpr) > 0.1) {
          currentDpr = wantDpr;
          renderer.setPixelRatio(currentDpr);
        }
      }

      if (built.animate) built.animate(elapsed, dt);

      if (now - lastEmit > 160) {
        lastEmit = now;
        const dist = camera.position.distanceTo(controls.target);
        setZoomPct(
          Math.round(Math.min(500, Math.max(50, (defaultDist / Math.max(dist, 0.5)) * 100)))
        );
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

    controlsApiRef.current = {
      focusOn: (id: string) => {
        const match = built.focusTargets.find((t) => t.id === id);
        if (match) startCameraTransition(match.cameraPosition, match.target, match.id);
      },
      resetView: () => {
        startCameraTransition(
          built.defaultCamera.position,
          built.defaultCamera.target,
          'overview'
        );
      },
      capturePng: () => {
        renderFrame();
        try {
          return renderer.domElement.toDataURL('image/png');
        } catch {
          return null;
        }
      },
    };

    const onVisibility = () => {
      if (!document.hidden) ensureRunning();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const checkInView = () => {
      const rect = container.getBoundingClientRect();
      const visible = rect.top < window.innerHeight + 240 && rect.bottom > -240;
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
      controls.removeEventListener('start', cancelTransition);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', checkInView);
      io?.disconnect();
      ro.disconnect();
      controls.dispose();
      built.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      controlsApiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneBuilder, mountReady]);

  const activeTargetObj = targets.find((t) => t.id === activeFocus);
  const activeSectionLabel =
    activeFocus === 'overview'
      ? isHi
        ? 'पूरा शोरूम'
        : 'Full Showroom'
      : activeTargetObj
      ? isHi
        ? activeTargetObj.labelHi
        : activeTargetObj.labelEn
      : isHi
      ? 'पूरा शोरूम'
      : 'Full Showroom';

  const handleSavePng = () => {
    const url = controlsApiRef.current?.capturePng();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sceneId}-rr-tech-labs.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div
      data-testid="showroom-cutaway-card"
      data-cutaway-scene={sceneId}
      className="smoked-card-hover rounded-2xl border border-white/15 p-4 sm:p-5 theme-surface space-y-3"
    >
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500/30 to-amber-500/20 border border-sky-400/40 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-sky-200" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-bold rr-gradient-text-soft truncate">
              {isHi ? titleHi : titleEn}
            </h3>
            <p className="text-[11px] text-gray-400 truncate">
              {isHi
                ? '360° घुमाएँ, ज़ूम करें • सीधे किसी भी सेक्शन पर टैप कर नज़दीक से देखें'
                : '360° orbit & zoom • Click/tap directly on any section inside to zoom in'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/75 border border-white/15 text-sky-200 tabular-nums">
            {zoomPct}%
          </span>
          <button
            type="button"
            data-testid="showroom-reset-view-btn"
            onClick={() => controlsApiRef.current?.resetView()}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-sky-400/50 bg-sky-500/15 hover:bg-sky-500/25 text-sky-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{isHi ? 'रीसेट व्यू' : 'Reset View'}</span>
          </button>
          <button
            type="button"
            data-testid="showroom-save-png-btn"
            onClick={handleSavePng}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{isHi ? 'PNG सेव' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* Interactive WebGL Viewport */}
      <div className="relative rounded-xl border border-white/15 overflow-hidden bg-[#9f9991]">
        <div
          ref={mountRef}
          data-testid="showroom-cutaway-canvas"
          role="img"
          aria-label={isHi ? titleHi : titleEn}
          className="w-full h-[340px] sm:h-[440px] cursor-grab active:cursor-grabbing select-none"
        />

        {/* Crisp Active Section Label Pill */}
        <span
          data-testid="showroom-active-section-pill"
          className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/78 border border-white/20 text-[10.5px] font-semibold text-white"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" aria-hidden="true" />
          <span>{activeSectionLabel}</span>
        </span>

        <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/72 border border-white/15 text-[10px] font-mono text-gray-100">
          <Maximize2 className="w-3 h-3 text-sky-300 shrink-0" aria-hidden="true" />
          <span>{isHi ? 'टैप करें: सेक्शन ज़ूम' : 'Click any zone to zoom in'}</span>
        </span>
      </div>

      {/* Exact 6 Showroom Section Switcher Buttons */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          data-testid="showroom-focus-overview"
          aria-pressed={activeFocus === 'overview'}
          onClick={() => controlsApiRef.current?.resetView()}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            activeFocus === 'overview'
              ? 'border-sky-400/75 bg-sky-500/20 text-sky-100'
              : 'border-white/12 bg-black/60 text-gray-300 hover:border-white/30'
          }`}
        >
          {isHi ? 'पूरा शोरूम' : 'Full Showroom'}
        </button>
        {targets.map((t) => {
          const active = activeFocus === t.id;
          return (
            <button
              key={t.id}
              type="button"
              data-testid={`showroom-focus-${t.id}`}
              aria-pressed={active}
              onClick={() => controlsApiRef.current?.focusOn(t.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'border-sky-400/75 bg-sky-500/20 text-sky-100'
                  : 'border-white/12 bg-black/60 text-gray-300 hover:border-white/30'
              }`}
            >
              {isHi ? t.labelHi : t.labelEn}
            </button>
          );
        })}
      </div>
    </div>
  );
}
