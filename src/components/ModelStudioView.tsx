import { ChangeEvent, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import '@google/model-viewer';
import {
  ChevronDown,
  ChevronUp,
  Grid3X3,
  Minus,
  Plus,
  Rotate3d,
  RotateCcw,
  ScanEye,
  Share2,
  Sparkles,
  Sun,
  Upload,
} from 'lucide-react';
import { STUDIO_HOLOGRAM_RENDERS } from '../data/hologramRenders';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { StudioAnimateFn } from '../three/materials';
import { shareContent } from '../utils/share';
import { LiquidWaveButton, type LiquidWaveState } from './LiquidWaveButton';
import {
  buildStudioModel,
  disposeObject3D,
  STUDIO_MODELS,
  type StudioModelId,
} from '../three/models';
import {
  afterDraw,
  createBloomComposer,
  createStudioRenderer,
  detectSoftwareGl,
  type StudioBloomComposer,
} from '../three/webglSupport';
import {
  clampRotationSpeed,
  clampZoomScale,
  computeNormalizedModelTransform,
  computeZoomMultiplier,
  computeZoomPositionOffset,
  LIGHTING_PRESETS,
  STUDIO_NEON_FILTERS,
  type LightingPresetId,
  type NeonFilterId,
} from '../utils/studioMath';
import { VISUAL_THEMES, type VisualThemeId } from '../utils/theme';
import {
  computeTiltParallax,
  REST_TILT_PARALLAX,
  type TiltParallaxState,
} from '../utils/tiltParallax';

const STUDIO_MIN_DISTANCE = 2.0;
const STUDIO_MAX_DISTANCE = 11.0;
const STUDIO_DEFAULT_DIST = Math.hypot(0, 0.8, 5.25);
const STUDIO_MIN_ZOOM = computeZoomMultiplier(STUDIO_MAX_DISTANCE, STUDIO_DEFAULT_DIST);
const STUDIO_MAX_ZOOM = computeZoomMultiplier(STUDIO_MIN_DISTANCE, STUDIO_DEFAULT_DIST);

interface ModelStudioViewProps {
  visualTheme: VisualThemeId;
  lang: LanguageCode;
  copy: SiteDictionary;
}

type StudioEngine = 'gallery' | 'threejs' | 'model-viewer';

type ModelViewerDomElement = HTMLElement & {
  canActivateAR?: boolean;
  activateAR?: () => Promise<void> | void;
};

export function ModelStudioView({ visualTheme, lang, copy }: ModelStudioViewProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modelViewerRef = useRef<ModelViewerDomElement | null>(null);
  const pendingArLaunchRef = useRef<boolean>(false);

  const [engine, setEngine] = useState<StudioEngine>('threejs');
  const [selectedModel, setSelectedModel] = useState<StudioModelId>('rr-crown');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadedGlbUrl, setUploadedGlbUrl] = useState<string | null>(null);
  const [generatedGlbUrl, setGeneratedGlbUrl] = useState<string | null>(null);

  // Interactive 3D Parallax Gallery states
  const [neonFilter, setNeonFilter] = useState<NeonFilterId>('studio-daylight');
  const [zoomScale, setZoomScale] = useState<number>(1.0);
  const [hudGrid, setHudGrid] = useState<boolean>(false);
  const [tiltState, setTiltState] = useState<TiltParallaxState>(REST_TILT_PARALLAX);

  // WebGL & AR fallback states for uploaded GLB / WebXR AR
  const [lightingId, setLightingId] = useState<LightingPresetId>('daylight');
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.65);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [dockExpanded, setDockExpanded] = useState<boolean>(true);
  const [webglZoomDisplay, setWebglZoomDisplay] = useState<number>(1.0);
  const [loadStatus, setLoadStatus] = useState<{
    state: 'idle' | 'loading' | 'error';
    message?: string;
  }>({ state: 'idle' });
  const [exportState, setExportState] = useState<LiquidWaveState>('idle');
  const [exportProgress, setExportProgress] = useState(0);
  const exportTimerRef = useRef<number | null>(null);
  const exportResetRef = useRef<number | null>(null);

  const speedRef = useRef(rotationSpeed);
  speedRef.current = rotationSpeed;
  const wireframeRef = useRef(wireframe);
  wireframeRef.current = wireframe;
  const themeRef = useRef(visualTheme);
  themeRef.current = visualTheme;
  const engineRef = useRef<StudioEngine>(engine);
  engineRef.current = engine;
  const resumeLoopRef = useRef<(() => void) | null>(null);

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    bloom: StudioBloomComposer | null;
    activeRoot: THREE.Object3D | null;
    hemi: THREE.HemisphereLight;
    key: THREE.DirectionalLight;
    rim: THREE.DirectionalLight;
    isSoftwareGl: boolean;
  } | null>(null);

  // Sync Three.js lighting preset & stage background when in WebGL mode
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const preset = LIGHTING_PRESETS[lightingId];
    const themeMeta = VISUAL_THEMES[visualTheme];
    refs.key.color.set(preset.keyColor);
    refs.key.intensity = preset.keyIntensity;
    refs.hemi.color.set(preset.hemiSky);
    refs.hemi.groundColor.set(preset.hemiGround);
    refs.hemi.intensity = preset.hemiIntensity;
    refs.rim.color.set(
      visualTheme === 'royal-gold' && lightingId === 'daylight'
        ? themeMeta.rimHex
        : preset.rimColor
    );
    refs.rim.intensity = preset.rimIntensity;
    refs.renderer.toneMappingExposure = preset.exposure;
    refs.scene.background = new THREE.Color(themeMeta.stageBgHex);
  }, [lightingId, visualTheme]);

  // Sync wireframe flag for custom WebGL inspection
  useEffect(() => {
    const root = sceneRefs.current?.activeRoot;
    if (!root) return;
    root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if (m && 'wireframe' in m) {
            (m as THREE.MeshStandardMaterial).wireframe = wireframe;
          }
        });
      }
    });
  }, [wireframe, selectedModel, uploadedFileName]);

  // Initialize Three.js WebGL backend (for custom .GLB inspection & WebXR GLB export)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    const renderer = createStudioRenderer(width, height, isSoftwareGl, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setLoadStatus({
        state: 'error',
        message: 'WebGL context paused by GPU driver. Reloading 3D stage...',
      });
    };
    const onContextRestored = () => {
      setLoadStatus({ state: 'idle' });
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(VISUAL_THEMES[themeRef.current].stageBgHex);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.9, 5.25);

    const preset = LIGHTING_PRESETS[lightingId];
    const hemi = new THREE.HemisphereLight(preset.hemiSky, preset.hemiGround, preset.hemiIntensity);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(preset.keyColor, preset.keyIntensity);
    key.position.set(4, 6, 4);
    key.castShadow = !isSoftwareGl;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(preset.rimColor, preset.rimIntensity);
    rim.position.set(-4, 2, -4);
    scene.add(rim);

    const stageGrid = new THREE.GridHelper(12, 24, 0x94a3b8, 0xcbd5e1);
    stageGrid.position.y = -1.45;
    (stageGrid.material as THREE.Material).transparent = true;
    (stageGrid.material as THREE.Material).opacity = 0.25;
    scene.add(stageGrid);

    const initialModel = buildStudioModel(selectedModel, isSoftwareGl);
    initialModel.position.y = 0.35;
    scene.add(initialModel);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.1, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = STUDIO_MIN_DISTANCE;
    controls.maxDistance = STUDIO_MAX_DISTANCE;

    const onControlsChange = () => {
      const dist = camera.position.distanceTo(controls.target);
      const next = computeZoomMultiplier(dist, STUDIO_DEFAULT_DIST);
      setWebglZoomDisplay((prev) => (prev === next ? prev : next));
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
    renderer.toneMappingExposure = preset.exposure;

    sceneRefs.current = {
      scene,
      camera,
      renderer,
      controls,
      bloom,
      activeRoot: initialModel,
      hemi,
      key,
      rim,
      isSoftwareGl,
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const timerState = { id: 0, cancelled: false };
    let rafId = 0;
    let inView = true;
    let loopActive = false;
    const startTime = performance.now();
    let lastTime = startTime;

    const shouldRun = () =>
      !timerState.cancelled &&
      inView &&
      !document.hidden &&
      engineRef.current === 'threejs';

    const renderFrame = () => {
      if (bloom) {
        bloom.composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    const loop = () => {
      if (!shouldRun()) {
        loopActive = false;
        return;
      }
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;
      const currentRoot = sceneRefs.current?.activeRoot;
      if (currentRoot) {
        if (speedRef.current > 0) {
          currentRoot.rotation.y += dt * speedRef.current * 0.72;
        }
        const animateFn = currentRoot.userData?.animate as StudioAnimateFn | undefined;
        if (animateFn) {
          animateFn(elapsed, dt, speedRef.current);
        }
        const shaders = currentRoot.userData?.shaders as THREE.ShaderMaterial[] | undefined;
        if (shaders) {
          for (let i = 0; i < shaders.length; i++) {
            if (shaders[i].uniforms.uTime) {
              shaders[i].uniforms.uTime.value = elapsed;
            }
          }
        }
      }
      controls.update();
      renderFrame();
      if (isSoftwareGl) {
        afterDraw(renderer, loop, timerState);
      } else {
        rafId = requestAnimationFrame(loop);
      }
    };

    const ensureRunning = () => {
      if (!shouldRun() || loopActive) return;
      loopActive = true;
      lastTime = performance.now();
      loop();
    };
    resumeLoopRef.current = ensureRunning;

    const onVisibilityChange = () => {
      if (!document.hidden) {
        ensureRunning();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
              if (inView) {
                ensureRunning();
              }
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    ensureRunning();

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
      resumeLoopRef.current = null;
      cancelAnimationFrame(rafId);
      clearTimeout(timerState.id);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      intersectionObserver?.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      if (sceneRefs.current?.activeRoot) {
        disposeObject3D(sceneRefs.current.activeRoot);
      }
      stageGrid.geometry.dispose();
      (stageGrid.material as THREE.Material).dispose();
      bloom?.composer.dispose();
      envTex.dispose();
      renderer.dispose();
      sceneRefs.current = null;
    };
  }, []);

  useEffect(() => {
    if (engine === 'threejs') {
      resumeLoopRef.current?.();
    }
  }, [engine]);

  const selectStudioModel = (modelId: StudioModelId) => {
    setSelectedModel(modelId);
    setUploadedFileName(null);
    setLoadStatus({ state: 'idle' });
    setZoomScale(1.0);
    setTiltState(REST_TILT_PARALLAX);
    const refs = sceneRefs.current;
    if (!refs) return;

    if (refs.activeRoot) {
      refs.scene.remove(refs.activeRoot);
      disposeObject3D(refs.activeRoot);
    }
    const nextGroup = buildStudioModel(modelId, refs.isSoftwareGl);
    nextGroup.position.y = 0.35;
    nextGroup.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if (m && 'wireframe' in m) {
            (m as THREE.MeshStandardMaterial).wireframe = wireframeRef.current;
          }
        });
      }
    });
    refs.scene.add(nextGroup);
    refs.activeRoot = nextGroup;
    refs.camera.position.set(0, 0.9, 5.25);
    refs.controls.target.set(0, 0.1, 0);
    refs.controls.update();
    setWebglZoomDisplay(1.0);
    if (refs.bloom) {
      refs.bloom.composer.render();
    } else {
      refs.renderer.render(refs.scene, refs.camera);
    }
  };

  useEffect(() => {
    if (engine !== 'model-viewer' || uploadedGlbUrl) return;
    const refs = sceneRefs.current;
    if (!refs?.activeRoot) return;
    let active = true;

    const exportRoot = new THREE.Group();
    const mat4 = new THREE.Matrix4();
    refs.activeRoot.updateMatrixWorld(true);
    refs.activeRoot.traverse((obj) => {
      if (obj instanceof THREE.InstancedMesh) {
        for (let i = 0; i < obj.count; i++) {
          obj.getMatrixAt(i, mat4);
          const m = new THREE.Mesh(obj.geometry, obj.material);
          m.applyMatrix4(mat4);
          exportRoot.add(m);
        }
      } else if (obj instanceof THREE.Mesh) {
        const clone = new THREE.Mesh(obj.geometry, obj.material);
        clone.position.copy(obj.position);
        clone.rotation.copy(obj.rotation);
        clone.scale.copy(obj.scale);
        exportRoot.add(clone);
      }
    });

    const exporter = new GLTFExporter();
    exporter.parse(
      exportRoot,
      (result) => {
        if (!active) return;
        if (result instanceof ArrayBuffer) {
          const blob = new Blob([result], { type: 'model/gltf-binary' });
          const url = URL.createObjectURL(blob);
          setGeneratedGlbUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
          });
        }
      },
      () => {},
      { binary: true }
    );
    return () => {
      active = false;
    };
  }, [engine, selectedModel, uploadedGlbUrl]);

  useEffect(() => {
    return () => {
      if (uploadedGlbUrl) URL.revokeObjectURL(uploadedGlbUrl);
      if (generatedGlbUrl) URL.revokeObjectURL(generatedGlbUrl);
      if (exportTimerRef.current !== null) window.clearInterval(exportTimerRef.current);
      if (exportResetRef.current !== null) window.clearTimeout(exportResetRef.current);
    };
  }, [uploadedGlbUrl, generatedGlbUrl]);

  const handleExportGlb = () => {
    if (exportState !== 'idle') return;
    setExportState('active');
    setExportProgress(10);

    const triggerBlobDownload = (url: string, filename: string, shouldRevoke: boolean) => {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (shouldRevoke) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1200);
      }
      setExportProgress(100);
      setExportState('done');
      exportResetRef.current = window.setTimeout(() => {
        setExportState('idle');
        setExportProgress(0);
      }, 1600);
    };

    const existingUrl = uploadedGlbUrl || generatedGlbUrl;
    const fileLabel = uploadedFileName || `${selectedModel}.glb`;

    if (existingUrl) {
      let pct = 10;
      exportTimerRef.current = window.setInterval(() => {
        pct = Math.min(100, pct + 22);
        setExportProgress(pct);
        if (pct >= 100) {
          if (exportTimerRef.current !== null) {
            window.clearInterval(exportTimerRef.current);
            exportTimerRef.current = null;
          }
          triggerBlobDownload(existingUrl, fileLabel, false);
        }
      }, 95);
      return;
    }

    const refs = sceneRefs.current;
    if (!refs?.activeRoot) {
      setExportState('idle');
      setExportProgress(0);
      return;
    }

    let pct = 18;
    setExportProgress(pct);
    exportTimerRef.current = window.setInterval(() => {
      pct = Math.min(88, pct + 14);
      setExportProgress(pct);
    }, 120);

    const exportRoot = new THREE.Group();
    const mat4 = new THREE.Matrix4();
    refs.activeRoot.updateMatrixWorld(true);
    refs.activeRoot.traverse((obj) => {
      if (obj instanceof THREE.InstancedMesh) {
        for (let i = 0; i < obj.count; i++) {
          obj.getMatrixAt(i, mat4);
          const m = new THREE.Mesh(obj.geometry, obj.material);
          m.applyMatrix4(mat4);
          exportRoot.add(m);
        }
      } else if (obj instanceof THREE.Mesh) {
        const clone = new THREE.Mesh(obj.geometry, obj.material);
        clone.position.copy(obj.position);
        clone.rotation.copy(obj.rotation);
        clone.scale.copy(obj.scale);
        exportRoot.add(clone);
      }
    });

    const exporter = new GLTFExporter();
    exporter.parse(
      exportRoot,
      (result) => {
        if (exportTimerRef.current !== null) {
          window.clearInterval(exportTimerRef.current);
          exportTimerRef.current = null;
        }
        if (result instanceof ArrayBuffer) {
          const blob = new Blob([result], { type: 'model/gltf-binary' });
          const url = URL.createObjectURL(blob);
          triggerBlobDownload(url, fileLabel, true);
        } else {
          setExportState('idle');
          setExportProgress(0);
        }
      },
      () => {
        if (exportTimerRef.current !== null) {
          window.clearInterval(exportTimerRef.current);
          exportTimerRef.current = null;
        }
        setExportState('idle');
        setExportProgress(0);
      },
      { binary: true }
    );
  };

  const modelViewerSrc = uploadedGlbUrl || generatedGlbUrl || undefined;

  const tryActivateAr = () => {
    const mv = modelViewerRef.current;
    if (!mv) return;
    if (mv.canActivateAR && typeof mv.activateAR === 'function') {
      pendingArLaunchRef.current = false;
      setLoadStatus({ state: 'idle' });
      Promise.resolve(mv.activateAR()).catch((err) => {
        setLoadStatus({
          state: 'error',
          message: `${err?.message || 'AR Session not supported'}. ${copy.studio.arDesktopHint}`,
        });
      });
    } else if (pendingArLaunchRef.current) {
      pendingArLaunchRef.current = false;
      setLoadStatus({
        state: 'loading',
        message: copy.studio.arDesktopHint,
      });
    }
  };

  useEffect(() => {
    const mv = modelViewerRef.current;
    if (engine !== 'model-viewer' || !mv) return;
    const onLoad = () => {
      if (pendingArLaunchRef.current) {
        tryActivateAr();
      }
    };
    mv.addEventListener('load', onLoad);
    return () => {
      mv.removeEventListener('load', onLoad);
    };
  }, [engine, modelViewerSrc]);

  const handleLaunchWebXrAr = () => {
    pendingArLaunchRef.current = true;
    setLoadStatus({
      state: 'loading',
      message: copy.studio.arLaunchingText,
    });
    if (engine !== 'model-viewer') {
      setEngine('model-viewer');
    } else if (modelViewerSrc) {
      window.setTimeout(() => {
        tryActivateAr();
      }, 60);
    }
  };

  const handleGlbUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.glb') && !lower.endsWith('.gltf')) {
      setLoadStatus({
        state: 'error',
        message: 'Unsupported format. Please select a .glb or .gltf 3D asset.',
      });
      return;
    }

    setLoadStatus({ state: 'loading', message: `Parsing ${file.name}...` });
    const objectUrl = URL.createObjectURL(file);
    setUploadedGlbUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    try {
      const buffer = await file.arrayBuffer();
      const loader = new GLTFLoader();
      loader.parse(
        buffer,
        '',
        (gltf) => {
          const refs = sceneRefs.current;
          if (!refs) return;
          const wrapper = new THREE.Group();
          const modelScene = gltf.scene;

          const box = new THREE.Box3().setFromObject(modelScene);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const norm = computeNormalizedModelTransform(size, center, 2.6);

          modelScene.scale.setScalar(norm.scale);
          modelScene.position.set(norm.offset.x, norm.offset.y, norm.offset.z);
          wrapper.position.y = 0.35;
          wrapper.add(modelScene);

          if (refs.activeRoot) {
            refs.scene.remove(refs.activeRoot);
            disposeObject3D(refs.activeRoot);
          }
          refs.scene.add(wrapper);
          refs.activeRoot = wrapper;
          refs.camera.position.set(0, 0.9, 5.25);
          refs.controls.target.set(0, 0.1, 0);
          refs.controls.update();
          setWebglZoomDisplay(1.0);
          if (refs.bloom) {
            refs.bloom.composer.render();
          } else {
            refs.renderer.render(refs.scene, refs.camera);
          }

          setUploadedFileName(file.name);
          setEngine('threejs');
          setLoadStatus({ state: 'idle' });
        },
        () => {
          setLoadStatus({
            state: 'error',
            message: 'Unable to parse 3D geometry. Ensure the .glb file is valid.',
          });
        }
      );
    } catch {
      setLoadStatus({
        state: 'error',
        message: 'Failed to read the selected file from device storage.',
      });
    }
  };

  const handleWebglZoom = (direction: 'in' | 'out') => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const nextPos = computeZoomPositionOffset(
      refs.camera.position,
      refs.controls.target,
      direction,
      refs.controls.minDistance,
      refs.controls.maxDistance,
      0.8
    );
    refs.camera.position.set(nextPos.x, nextPos.y, nextPos.z);
    refs.controls.update();
    const dist = refs.camera.position.distanceTo(refs.controls.target);
    setWebglZoomDisplay(computeZoomMultiplier(dist, STUDIO_DEFAULT_DIST));
    if (refs.bloom) {
      refs.bloom.composer.render();
    } else {
      refs.renderer.render(refs.scene, refs.camera);
    }
  };

  const resetView = () => {
    setZoomScale(1.0);
    setWebglZoomDisplay(1.0);
    setNeonFilter('studio-daylight');
    setHudGrid(false);
    setTiltState(REST_TILT_PARALLAX);
    const refs = sceneRefs.current;
    if (!refs) return;
    refs.camera.position.set(0, 0.9, 5.25);
    refs.controls.target.set(0, 0.1, 0);
    refs.controls.update();
    if (refs.activeRoot) {
      refs.activeRoot.rotation.set(0, 0, 0);
    }
    if (refs.bloom) {
      refs.bloom.composer.render();
    } else {
      refs.renderer.render(refs.scene, refs.camera);
    }
  };

  const handleGalleryPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setTiltState(computeTiltParallax(e.clientX, e.clientY, rect));
  };

  const handleGalleryTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTiltState(computeTiltParallax(t.clientX, t.clientY, rect));
  };

  const activeMeta = copy.studio.models[selectedModel];
  const activeRender = STUDIO_HOLOGRAM_RENDERS[selectedModel];
  const activeFilter = STUDIO_NEON_FILTERS[neonFilter];

  return (
    <section
      aria-labelledby="studio-heading"
      className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6"
    >
      {/* Top Studio Header Strip */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-4">
        <div>
          <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
            {copy.studio.eyebrow}
          </p>
          <h1
            id="studio-heading"
            className="text-[22px] sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)] mt-0.5"
          >
            {copy.studio.heading}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5 max-w-2xl">
            {uploadedFileName
              ? `${copy.studio.inspectingPrefix} ${uploadedFileName}`
              : `${activeMeta.name} — ${activeMeta.subtitle}`}
          </p>
        </div>

        {/* Mode Switch + WebXR AR + Upload GLB */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="3D Studio Render Mode"
            className="inline-flex items-center p-0.5 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-hairline)]"
          >
            <button
              type="button"
              data-testid="studio-mode-threejs"
              onClick={() => setEngine('threejs')}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                engine === 'threejs'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {copy.studio.threeJsBtn}
            </button>
            <button
              type="button"
              data-testid="studio-mode-mv"
              onClick={() => setEngine('model-viewer')}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                engine === 'model-viewer'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {copy.studio.modelViewerBtn}
            </button>
            <button
              type="button"
              data-testid="studio-mode-gallery"
              onClick={() => {
                setEngine('gallery');
                setUploadedFileName(null);
              }}
              className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                engine === 'gallery'
                  ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {copy.studio.hologramGalleryBtn}
            </button>
          </div>

          <button
            type="button"
            data-testid="webxr-ar-button"
            onClick={handleLaunchWebXrAr}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg border border-[var(--accent)]/60 bg-[var(--accent-soft)] text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ScanEye className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.studio.arRoomBtn}
          </button>

          <button
            type="button"
            data-testid="studio-share-btn"
            onClick={async () => {
              await shareContent({
                title: `${activeMeta.name} — RR Tech Labs 3D Studio`,
                text: activeMeta.subtitle,
                url: window.location.href,
              });
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] text-[var(--ink-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Share Studio Model"
          >
            <Share2 className="w-3.5 h-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
            <span>Share Model</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            onChange={handleGlbUpload}
            className="sr-only"
            id="glb-file-upload"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.studio.uploadBtn}
          </button>

          <LiquidWaveButton
            idleLabel="Export .GLB"
            idleLabelHi=".GLB डाउनलोड"
            state={exportState}
            progress={exportProgress}
            lang={lang}
            onClick={handleExportGlb}
            testId="studio-export-wave-btn"
            className="min-w-[164px]"
          />
        </div>
      </div>

      {/* Horizontal Pill Selector for All 10 Live 3D Models */}
      <div
        role="tablist"
        aria-label={lang === 'hi' ? '10 3D मॉडल चुनें' : 'Select 3D model'}
        data-testid="studio-model-selector"
        className="mb-3 flex items-center gap-1.5 overflow-x-auto pb-1.5"
      >
        {STUDIO_MODELS.map((model) => {
          const isActive = !uploadedFileName && selectedModel === model.id;
          return (
            <button
              key={model.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`model-pill-${model.id}`}
              onClick={() => selectStudioModel(model.id)}
              className={`inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded-full border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-xs'
                  : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)] hover:border-[var(--accent)]'
              }`}
            >
              <span className="font-mono text-[10px] opacity-80">{model.indexLabel}.</span>
              <span>{copy.studio.models[model.id].name}</span>
            </button>
          );
        })}
      </div>

      {/* Status Banner if Loading or Error */}
      {loadStatus.state !== 'idle' && (
        <div
          role="status"
          className={`mb-3 px-3.5 py-2 rounded-lg text-xs font-medium border ${
            loadStatus.state === 'error'
              ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900'
              : 'bg-[var(--accent-soft)] text-[var(--ink-primary)] border-[var(--accent)]/40'
          }`}
        >
          {loadStatus.message}
        </div>
      )}

      {/* Main 3D Stage */}
      <div className="relative w-full h-[310px] sm:h-[430px] rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
        {/* MODE 2 (Optional): Photorealistic 3D Hologram & Depth Parallax Gallery */}
        {engine === 'gallery' && (
          <div
            data-testid="studio-hologram-stage"
            data-neon-filter={neonFilter}
            onPointerMove={handleGalleryPointerMove}
            onPointerLeave={() => setTiltState(REST_TILT_PARALLAX)}
            onTouchMove={handleGalleryTouchMove}
            onTouchEnd={() => setTiltState(REST_TILT_PARALLAX)}
            className="relative w-full h-full overflow-hidden flex items-center justify-center bg-slate-950 select-none cursor-crosshair"
            style={{
              boxShadow: `inset 0 0 90px ${activeFilter.rimGlow}`,
            }}
          >
            {/* Interactive 3D Tilting & Zooming High-Res Render Layer */}
            <div
              style={{
                transform: `perspective(1200px) rotateX(${tiltState.rx * 0.9}deg) rotateY(${tiltState.ry * 0.9}deg) scale(${zoomScale})`,
                transition: tiltState.active
                  ? 'transform 90ms ease-out'
                  : 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative w-full h-full will-change-transform"
            >
              <img
                src={activeRender.image}
                alt={`${activeMeta.name} — ${activeMeta.subtitle}`}
                draggable={false}
                style={{
                  filter: activeFilter.cssFilter,
                  transform: `translate3d(${tiltState.bgX * 1.3}px, ${tiltState.bgY * 1.3}px, 0) scale(1.04)`,
                  transition: tiltState.active
                    ? 'transform 110ms ease-out, filter 240ms ease'
                    : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1), filter 240ms ease',
                }}
                className="w-full h-full object-cover object-center will-change-transform"
              />
            </div>

            {/* Neon Lighting Color Grade & Radial Studio Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-all duration-300"
              style={{ background: activeFilter.overlayGradient }}
            />

            {/* Specular Holographic Light Sheen Tracking Pointer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: tiltState.active ? 0.9 : 0.35,
                background: `radial-gradient(circle at ${tiltState.glareX}% ${tiltState.glareY}%, rgba(255,255,255,0.24), transparent 52%)`,
              }}
            />

            {/* Optional Architectural Hologram Blueprint HUD Grid */}
            {hudGrid && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(34,211,238,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.22) 1px, transparent 1px)',
                  backgroundSize: '42px 42px',
                }}
              />
            )}

            {/* Top Left & Right Spec Badges */}
            <div className="pointer-events-none absolute top-4 inset-x-4 z-10 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg backdrop-blur-md bg-slate-950/70 border border-white/15 text-xs font-semibold text-white">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                <span>{activeMeta.name}</span>
              </div>
              <div className="px-2.5 py-1 rounded-md backdrop-blur-md bg-slate-950/70 border border-white/15 font-mono text-[11px] font-semibold text-slate-100 tabular-nums">
                {zoomScale.toFixed(2)}× · {copy.studio.neonFilters[neonFilter]}
              </div>
            </div>
          </div>
        )}

        {/* MODE 1 (DEFAULT): Live Interactive 360° Three.js WebGL Stage */}
        {engine === 'threejs' && (
          <>
            <div className="pointer-events-none absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-white/15 text-[11px] font-semibold text-white">
                <Sparkles className="w-3 h-3 text-purple-300" aria-hidden="true" />
                <span>{uploadedFileName || activeMeta.name}</span>
              </div>
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-950/90 border border-white/15 text-[10.5px] font-semibold text-slate-100">
                <Rotate3d className="w-3 h-3 text-cyan-300" aria-hidden="true" />
                <span>{copy.home.dragCue}</span>
              </div>
            </div>

            {/* On-Screen Zoom In / Out Button Controls for Mobile & Touch Accessibility */}
            <div
              role="group"
              aria-label={copy.studio.zoomLabel}
              onPointerDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              className="pointer-events-auto absolute bottom-3 right-3 z-20 inline-flex items-center gap-0.5 p-1 rounded-xl bg-slate-950/92 border border-white/20 shadow-xl"
            >
              <button
                type="button"
                data-testid="studio-zoom-out"
                disabled={webglZoomDisplay <= STUDIO_MIN_ZOOM}
                onClick={(e) => {
                  e.stopPropagation();
                  handleWebglZoom('out');
                }}
                aria-label={copy.studio.zoomOutBtn}
                className="w-8 h-8 rounded-lg text-white flex items-center justify-center hover:bg-white/10 active:bg-white/20 disabled:opacity-35 disabled:pointer-events-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span
                data-testid="studio-zoom-value"
                className="px-1.5 text-[11px] font-mono font-semibold text-slate-200 tabular-nums select-none min-w-[2.5rem] text-center"
              >
                {webglZoomDisplay.toFixed(1)}×
              </span>
              <button
                type="button"
                data-testid="studio-zoom-in"
                disabled={webglZoomDisplay >= STUDIO_MAX_ZOOM}
                onClick={(e) => {
                  e.stopPropagation();
                  handleWebglZoom('in');
                }}
                aria-label={copy.studio.zoomInBtn}
                className="w-8 h-8 rounded-lg text-white flex items-center justify-center hover:bg-white/10 active:bg-white/20 disabled:opacity-35 disabled:pointer-events-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </>
        )}

        <div
          ref={mountRef}
          data-testid="studio-3d-canvas"
          className={`w-full h-full cursor-grab active:cursor-grabbing ${
            engine === 'threejs' ? 'block' : 'hidden'
          }`}
        />

        {/* MODE 3: Model-Viewer WebXR AR Stage */}
        {engine === 'model-viewer' && (
          <div
            data-testid="model-viewer-stage"
            className="w-full h-full flex items-center justify-center bg-[var(--bg-surface-muted)]"
          >
            {modelViewerSrc ? (
              <model-viewer
                ref={modelViewerRef}
                src={modelViewerSrc}
                alt={uploadedFileName || activeMeta.name}
                ar
                ar-modes="webxr scene-viewer quick-look"
                camera-controls
                auto-rotate={rotationSpeed > 0}
                rotation-per-second={`${Math.round(rotationSpeed * 30)}deg`}
                shadow-intensity="1"
                environment-image="neutral"
                touch-action="pan-y"
                style={{ width: '100%', height: '100%' }}
              >
                <button
                  slot="ar-button"
                  type="button"
                  className="absolute top-4 right-4 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white shadow-lg cursor-pointer"
                >
                  <ScanEye className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.studio.arSlotBtn}</span>
                </button>
              </model-viewer>
            ) : (
              <p className="text-sm text-[var(--ink-muted)]">
                {copy.studio.preparingText}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Collapsible Studio Control Deck Placed Cleanly Below 3D Stage */}
      <div className="mt-3 w-full flex flex-col items-center">
        <div className="w-full flex justify-end mb-1.5">
          <button
            type="button"
            onClick={() => setDockExpanded((v) => !v)}
            aria-expanded={dockExpanded}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-hairline)] shadow-xs cursor-pointer"
          >
            {dockExpanded ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.studio.hideControls}
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.studio.showControls}
              </>
            )}
          </button>
        </div>

        {dockExpanded && (
          <div className="relative w-full rounded-xl theme-surface border p-3 sm:p-3.5 flex flex-col gap-2.5 overflow-hidden">
            {engine === 'gallery' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] mr-1">
                      <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.studio.lightingLabel}
                    </span>
                    {(Object.keys(STUDIO_NEON_FILTERS) as NeonFilterId[]).map((fid) => (
                      <button
                        key={fid}
                        type="button"
                        data-testid={`neon-filter-${fid}`}
                        onClick={() => setNeonFilter(fid)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          neonFilter === fid
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: STUDIO_NEON_FILTERS[fid].swatchHex }}
                        />
                        <span>{copy.studio.neonFilters[fid]}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setHudGrid((g) => !g)}
                      aria-pressed={hudGrid}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        hudGrid
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                          : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)]'
                      }`}
                    >
                      <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.studio.wireframeBtn}
                    </button>
                    <button
                      type="button"
                      onClick={resetView}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.studio.resetViewBtn}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="truncate font-medium text-[var(--ink-primary)]">
                    {activeMeta.name}
                  </span>

                  <div className="flex items-center gap-2.5">
                    <span className="whitespace-nowrap font-medium">{copy.studio.zoomLabel}</span>
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => setZoomScale((z) => clampZoomScale(z - 0.25))}
                      className="w-6 h-6 rounded border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <input
                      type="range"
                      aria-label={copy.studio.zoomLabel}
                      min="1"
                      max="2.5"
                      step="0.05"
                      value={zoomScale}
                      onChange={(ev) => setZoomScale(clampZoomScale(Number(ev.target.value)))}
                      className="w-24 sm:w-28 accent-[var(--accent)] cursor-pointer"
                    />
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => setZoomScale((z) => clampZoomScale(z + 0.25))}
                      className="w-6 h-6 rounded border border-[var(--border-hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                    </button>
                    <span className="font-mono tabular-nums w-10 text-right text-[var(--ink-primary)]">
                      {zoomScale.toFixed(2)}x
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)]">
                      <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.studio.lightingLabel}
                    </span>
                    {(Object.keys(LIGHTING_PRESETS) as LightingPresetId[]).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setLightingId(id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          lightingId === id
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {copy.studio.lightingPresets[id]}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWireframe((w) => !w)}
                      aria-pressed={wireframe}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        wireframe
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                          : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-hairline)]'
                      }`}
                    >
                      <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
                      Wireframe
                    </button>
                    <button
                      type="button"
                      onClick={resetView}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      {copy.studio.resetViewBtn}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="truncate font-medium text-[var(--ink-primary)]">
                    {uploadedFileName || activeMeta.name}
                  </span>

                  <label className="flex items-center gap-3 text-xs font-medium text-[var(--ink-muted)]">
                    <span className="whitespace-nowrap">{copy.studio.rotationSpeedLabel}</span>
                    <input
                      type="range"
                      min="0"
                      max="3"
                      step="0.05"
                      value={rotationSpeed}
                      onChange={(ev) =>
                        setRotationSpeed(clampRotationSpeed(Number(ev.target.value)))
                      }
                      className="w-28 accent-[var(--accent)] cursor-pointer"
                    />
                    <span className="font-mono tabular-nums w-10 text-right text-[var(--ink-primary)]">
                      {rotationSpeed.toFixed(2)}x
                    </span>
                  </label>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
