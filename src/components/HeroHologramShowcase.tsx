import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronLeft, ChevronRight, Minus, Plus, Rotate3d, Sparkles } from 'lucide-react';
import { getHeroSculptureSlides, HERO_SCULPTURES } from '../data/heroSculptures';
import type { LanguageCode } from '../data/i18n';
import { buildHeroSculpture } from '../three/heroModels';
import { disposeObject3D, type StudioAnimateFn } from '../three/materials';
import {
  afterDraw,
  createBloomComposer,
  createStudioRenderer,
  detectSoftwareGl,
  type StudioBloomComposer,
} from '../three/webglSupport';
import {
  clampSlideIndex,
  formatSlideCounter,
  nextSlideIndex,
  prevSlideIndex,
  resolveSwipeDirection,
} from '../utils/carousel';
import { computeZoomMultiplier, computeZoomPositionOffset } from '../utils/studioMath';
import { VISUAL_THEMES, type VisualThemeId } from '../utils/theme';

const HERO_MIN_DISTANCE = 3.0;
const HERO_MAX_DISTANCE = 7.8;
const HERO_DEFAULT_DIST = Math.hypot(0, 0.45, 5.35);
const HERO_MIN_ZOOM = computeZoomMultiplier(HERO_MAX_DISTANCE, HERO_DEFAULT_DIST);
const HERO_MAX_ZOOM = computeZoomMultiplier(HERO_MIN_DISTANCE, HERO_DEFAULT_DIST);

interface HeroHologramShowcaseProps {
  visualTheme: VisualThemeId;
  lang: LanguageCode;
  dragCue: string;
}

export function HeroHologramShowcase({
  visualTheme,
  lang,
  dragCue,
}: HeroHologramShowcaseProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [contextLost, setContextLost] = useState(false);
  const [zoomDisplay, setZoomDisplay] = useState<number>(1.0);
  const [isOverdriveActive, setIsOverdriveActive] = useState(false);
  const [showShockwave, setShowShockwave] = useState(false);
  const overdriveRef = useRef(false);
  const burstUntilRef = useRef<number>(0);

  const handleMagicOverdrive = () => {
    const next = !overdriveRef.current;
    overdriveRef.current = next;
    setIsOverdriveActive(next);
    setShowShockwave(true);
    burstUntilRef.current = performance.now() + 2400;
    setTimeout(() => setShowShockwave(false), 1400);

    const refs = sceneRefs.current;
    if (!refs) return;
    if (refs.activeGroup) {
      refs.activeGroup.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((mat) => {
            if (mat && 'wireframe' in mat) {
              if (mat.userData.origWireframe === undefined) {
                mat.userData.origWireframe = (mat as any).wireframe;
              }
              (mat as any).wireframe = next ? true : mat.userData.origWireframe;
            }
          });
        }
      });
    }
  };

  const canvasMountRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const themeRef = useRef(visualTheme);
  themeRef.current = visualTheme;

  const slides = getHeroSculptureSlides(lang);
  const total = slides.length;
  const safeIdx = clampSlideIndex(slideIdx, total);
  const activeSlide = slides[safeIdx];

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    bloom: StudioBloomComposer | null;
    activeGroup: THREE.Group | null;
    shaders: THREE.ShaderMaterial[];
    rimLight: THREE.DirectionalLight;
    accentLight: THREE.PointLight;
    isSoftwareGl: boolean;
  } | null>(null);

  const goPrev = () => setSlideIdx((c) => prevSlideIndex(c, total));
  const goNext = () => setSlideIdx((c) => nextSlideIndex(c, total));

  const syncHeroZoom = () => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const dist = refs.camera.position.distanceTo(refs.controls.target);
    const next = computeZoomMultiplier(dist, HERO_DEFAULT_DIST);
    setZoomDisplay((prev) => (prev === next ? prev : next));
  };

  const handleHeroZoom = (direction: 'in' | 'out') => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const nextPos = computeZoomPositionOffset(
      refs.camera.position,
      refs.controls.target,
      direction,
      refs.controls.minDistance,
      refs.controls.maxDistance,
      0.82
    );
    refs.camera.position.set(nextPos.x, nextPos.y, nextPos.z);
    refs.controls.update();
    syncHeroZoom();
    if (refs.bloom) {
      refs.bloom.composer.render();
    } else {
      refs.renderer.render(refs.scene, refs.camera);
    }
  };

  // Mount persistent Three.js WebGL 360-degree interactive canvas
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 500;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(width, height, isSoftwareGl, true);
    } catch {
      setContextLost(true);
      return;
    }

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    camera.position.set(0, 0.45, 5.35);

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xf1f5f9, 1.4);
    keyLight.position.set(4.2, 5.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(
      VISUAL_THEMES[themeRef.current].rimHex,
      1.2
    );
    rimLight.position.set(-4.5, 2.2, -3.5);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(
      HERO_SCULPTURES[0].stageAccentHex,
      0.95,
      14,
      1.8
    );
    accentLight.position.set(0, -1.6, 2.5);
    scene.add(accentLight);

    const initialBuilt = buildHeroSculpture(HERO_SCULPTURES[0].id, isSoftwareGl);
    scene.add(initialBuilt.group);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0, 0);
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.rotateSpeed = 0.85;
    controls.zoomSpeed = 0.75;
    controls.minDistance = HERO_MIN_DISTANCE;
    controls.maxDistance = HERO_MAX_DISTANCE;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;

    const onControlsChange = () => {
      const dist = camera.position.distanceTo(controls.target);
      const next = computeZoomMultiplier(dist, HERO_DEFAULT_DIST);
      setZoomDisplay((prev) => (prev === next ? prev : next));
    };
    controls.addEventListener('change', onControlsChange);

    const bloom = createBloomComposer(
      renderer,
      scene,
      camera,
      width,
      height,
      isSoftwareGl,
      0.25
    );

    sceneRefs.current = {
      scene,
      camera,
      renderer,
      controls,
      bloom,
      activeGroup: initialBuilt.group,
      shaders: initialBuilt.shaders,
      rimLight,
      accentLight,
      isSoftwareGl,
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const timerState = { id: 0, cancelled: false };
    let rafId = 0;
    let isInView = true;
    const startTime = performance.now();
    let lastTime = startTime;

    const renderFrame = () => {
      if (bloom) {
        bloom.composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    const scheduleNext = () => {
      if (timerState.cancelled || !isInView || document.hidden) return;
      if (isSoftwareGl) {
        afterDraw(renderer, loop, timerState);
      } else {
        rafId = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      if (timerState.cancelled || !isInView || document.hidden) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const refs = sceneRefs.current;
      if (refs?.activeGroup) {
        const isOver = overdriveRef.current;
        const inBurst = now < burstUntilRef.current;
        const spinRate = inBurst ? 5.8 : isOver ? 1.6 : 0.36;
        refs.activeGroup.rotation.y += dt * spinRate;
        const animateFn = refs.activeGroup.userData?.animate as StudioAnimateFn | undefined;
        if (animateFn) {
          animateFn(elapsed, dt, inBurst ? 3.4 : isOver ? 2.0 : 0.85);
        }
        for (let i = 0; i < refs.shaders.length; i++) {
          if (refs.shaders[i].uniforms.uTime) {
            refs.shaders[i].uniforms.uTime.value = elapsed;
          }
        }
      }

      controls.update();
      renderFrame();
      scheduleNext();
    };
    loop();

    const resumeIfActive = () => {
      if (!timerState.cancelled && isInView && !document.hidden) {
        cancelAnimationFrame(rafId);
        clearTimeout(timerState.id);
        lastTime = performance.now();
        loop();
      }
    };

    const pauseLoop = () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerState.id);
    };

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries.some((entry) => entry.isIntersecting);
              if (visible === isInView) return;
              isInView = visible;
              if (isInView) {
                resumeIfActive();
              } else {
                pauseLoop();
              }
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        pauseLoop();
      } else {
        resumeIfActive();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      bloom?.composer.setSize(w, h);
      renderFrame();
    });
    resizeObserver.observe(container);

    return () => {
      timerState.cancelled = true;
      pauseLoop();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      if (sceneRefs.current?.activeGroup) {
        disposeObject3D(sceneRefs.current.activeGroup);
      }
      bloom?.composer.dispose();
      envTex.dispose();
      renderer.dispose();
      sceneRefs.current = null;
    };
  }, []);

  // Swap active 3D sculpture when carousel slide changes
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const spec = HERO_SCULPTURES[safeIdx];
    if (refs.activeGroup) {
      refs.scene.remove(refs.activeGroup);
      disposeObject3D(refs.activeGroup);
    }
    const built = buildHeroSculpture(spec.id, refs.isSoftwareGl);
    refs.scene.add(built.group);
    refs.activeGroup = built.group;
    refs.shaders = built.shaders;
    refs.accentLight.color.setHex(spec.stageAccentHex);
    refs.camera.position.set(0, 0.45, 5.35);
    refs.controls.target.set(0, 0, 0);
    refs.controls.update();
    setZoomDisplay(1.0);
    if (refs.bloom) {
      refs.bloom.composer.render();
    } else {
      refs.renderer.render(refs.scene, refs.camera);
    }
  }, [safeIdx]);

  // Update rim tint when visual theme changes
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.rimLight.color.set(VISUAL_THEMES[visualTheme].rimHex);
  }, [visualTheme]);

  // Touch swipe on top/bottom HUD strips switches 3D slides cleanly without conflicting with canvas 360° drag
  const handleHudTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    swipeStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleHudTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? swipeStartX.current;
    const dir = resolveSwipeDirection(endX - swipeStartX.current);
    swipeStartX.current = null;
    if (dir === 'next') goNext();
    if (dir === 'prev') goPrev();
  };

  return (
    <div
      data-testid="hero-hologram-showcase"
      data-slide-index={safeIdx}
      data-sculpture-id={activeSlide.id}
      className="relative h-[300px] sm:h-[420px] lg:h-[480px] rounded-2xl border border-white/15 bg-[#05040b] overflow-hidden select-none shadow-2xl"
    >
      {/* Ambient Chamber Gradient Behind Live WebGL Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${activeSlide.glowColor}, transparent 62%), radial-gradient(circle at 82% 18%, ${
            visualTheme === 'royal-gold' ? 'rgba(251,191,36,0.24)' : activeSlide.rimGradient
          }, transparent 52%), radial-gradient(circle at 18% 82%, rgba(99,102,241,0.18), transparent 50%)`,
        }}
      />

      {/* Giant Editorial Backdrop Typography behind 3D Sculpture */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-10 sm:top-9 z-0 px-4 text-center">
        <h1
          id="hero-brand-heading"
          className="font-display font-extrabold uppercase tracking-tighter leading-[0.88] text-[clamp(1.85rem,7.2vw,6.2rem)] text-white/[0.11]"
        >
          RR TECH LABS
        </h1>
      </div>

      {/* LIVE Interactive 360° Rotatable Three.js WebGL Canvas */}
      <div
        ref={canvasMountRef}
        data-testid="hero-3d-canvas"
        aria-label={`${activeSlide.title} — ${dragCue}`}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {contextLost && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/90 text-center px-6">
          <p className="font-display text-base font-bold text-white">{activeSlide.title}</p>
          <p className="text-xs text-slate-300 mt-1 max-w-md">{activeSlide.subtitle}</p>
        </div>
      )}

      {/* Expanding Cyan/Gold Energy Shockwave Ring and Sparkle Flare on Overdrive */}
      {showShockwave && (
        <div
          data-testid="overdrive-shockwave"
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden"
        >
          {/* Cyan Shockwave Ring */}
          <div className="absolute w-28 h-28 rounded-full border-2 border-cyan-400 animate-ping opacity-95 shadow-[0_0_50px_#22d3ee]" />
          {/* Gold Shockwave Ring */}
          <div className="absolute w-44 h-44 rounded-full border border-amber-300 animate-ping opacity-85 shadow-[0_0_60px_#fbbf24] [animation-delay:180ms]" />
          {/* Radial Plasma Flare */}
          <div className="absolute w-64 h-64 bg-gradient-to-r from-cyan-500/25 via-amber-400/25 to-purple-500/25 rounded-full blur-2xl animate-pulse" />
        </div>
      )}

      {/* Top Overlay: Slide Counter + Interactive Magic Overdrive Live WebGL Badge */}
      <div
        onTouchStart={handleHudTouchStart}
        onTouchEnd={handleHudTouchEnd}
        className="pointer-events-none absolute top-2.5 sm:top-3 inset-x-3 sm:inset-x-4 z-20 flex items-center justify-between gap-2"
      >
        <span
          data-testid="hero-holo-counter"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold tabular-nums bg-slate-950/90 text-white border border-white/20 shadow-sm"
        >
          {formatSlideCounter(safeIdx, total)}
        </span>

        <button
          type="button"
          data-testid="hero-magic-overdrive-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleMagicOverdrive();
          }}
          aria-label={
            isOverdriveActive
              ? 'Magic Overdrive Active: Click to restore metallic mode'
              : 'Live WebGL 3D: Click for Magic Overdrive wireframe & burst'
          }
          className={`pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold border shadow-lg transition-all cursor-pointer active:scale-95 ${
            isOverdriveActive
              ? 'bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-amber-500/30 text-cyan-200 border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.7)] ring-2 ring-cyan-400/60 animate-pulse'
              : `${activeSlide.badgeClass} ring-1 ring-white/25 hover:ring-amber-400/70 hover:shadow-[0_0_14px_rgba(251,191,36,0.5)]`
          }`}
        >
          <Sparkles
            className={`w-3.5 h-3.5 ${isOverdriveActive ? 'text-amber-300 animate-spin' : 'text-cyan-300'}`}
            aria-hidden="true"
          />
          <span>{activeSlide.tag}</span>
          <span className="text-[9px] px-1 py-0.2 rounded bg-black/50 font-mono tracking-wider uppercase text-amber-300">
            {isOverdriveActive ? 'OVERDRIVE' : '⚡ 3D'}
          </span>
        </button>
      </div>

      {/* On-Screen Zoom In / Out Controls for Touch & Mobile Accessibility */}
      <div
        role="group"
        aria-label={lang === 'hi' ? '3D ज़ूम नियंत्रण' : '3D zoom controls'}
        onPointerDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        className="pointer-events-auto absolute top-11 right-2.5 sm:top-12 sm:right-4 z-20 flex flex-col items-center p-1 gap-0.5 rounded-xl bg-slate-950/90 border border-white/20 shadow-lg"
      >
        <button
          type="button"
          data-testid="hero-zoom-in"
          disabled={zoomDisplay >= HERO_MAX_ZOOM}
          onClick={(e) => {
            e.stopPropagation();
            handleHeroZoom('in');
          }}
          aria-label={lang === 'hi' ? '3D मॉडल ज़ूम इन करें' : 'Zoom in 3D model'}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-white flex items-center justify-center hover:bg-white/10 active:bg-white/20 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <span
          data-testid="hero-zoom-value"
          className="px-1 py-0.5 text-[9.5px] font-mono font-semibold text-slate-300 tabular-nums select-none leading-none"
        >
          {zoomDisplay.toFixed(1)}×
        </span>
        <button
          type="button"
          data-testid="hero-zoom-out"
          disabled={zoomDisplay <= HERO_MIN_ZOOM}
          onClick={(e) => {
            e.stopPropagation();
            handleHeroZoom('out');
          }}
          aria-label={lang === 'hi' ? '3D मॉडल ज़ूम आउट करें' : 'Zoom out 3D model'}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-white flex items-center justify-center hover:bg-white/10 active:bg-white/20 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Left / Right Circular Navigation Arrows (Zero backdrop-blur over WebGL canvas) */}
      <button
        type="button"
        data-testid="hero-holo-prev"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        aria-label={lang === 'hi' ? 'पिछला 3D मॉडल' : 'Previous 3D sculpture'}
        className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-950/90 border border-white/25 text-white flex items-center justify-center shadow-lg hover:bg-slate-900 hover:border-white/60 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        data-testid="hero-holo-next"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        aria-label={lang === 'hi' ? 'अगला 3D मॉडल' : 'Next 3D sculpture'}
        className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-slate-950/90 border border-white/25 text-white flex items-center justify-center shadow-lg hover:bg-slate-900 hover:border-white/60 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Bottom Feature Plaque + 5 Sculpture Selector Dots + Drag 360° Cue */}
      <div
        onTouchStart={handleHudTouchStart}
        onTouchEnd={handleHudTouchEnd}
        className="absolute inset-x-2.5 sm:inset-x-4 bottom-2.5 sm:bottom-3.5 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pointer-events-none"
      >
        <div className="max-w-md rounded-xl bg-slate-950/90 border border-white/18 px-3 py-2 shadow-xl">
          <div className="font-display text-xs sm:text-sm font-bold text-white leading-tight">
            {activeSlide.title}
          </div>
          <p className="text-[10.5px] sm:text-xs text-slate-200/90 mt-0.5 leading-snug line-clamp-1 sm:line-clamp-2">
            {activeSlide.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between sm:flex-col sm:items-end gap-1.5">
          <div
            role="tablist"
            aria-label={lang === 'hi' ? '3D मॉडल्स चुनें' : 'Select 3D sculpture'}
            className="pointer-events-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/92 border border-white/20 shadow-md"
          >
            {slides.map((slide, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${idx + 1} / ${total}: ${slide.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950/85 border border-white/15 text-[10px] sm:text-[11px] font-medium text-slate-200">
            <Rotate3d className="w-3 h-3 text-purple-300" aria-hidden="true" />
            <span>{dragCue}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
