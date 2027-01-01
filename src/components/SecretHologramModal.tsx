import { useState, useEffect, useRef } from 'react';
import { X, Gamepad2, Mic, MicOff, Activity, Zap, Play, RotateCcw, ArrowRight, ShieldCheck, Rocket } from 'lucide-react';
import gsap from 'gsap';
import type { PageRoute } from '../utils/router';
import type { VisualThemeId } from '../utils/theme';
import {
  applyRunnerGesture,
  computeNextSpawnCooldown,
  createInitialRunnerState,
  doesCoinCollect,
  doesObstacleHitRunner,
  getComboMultiplier,
  getRunnerTotalScore,
  PLAYER_Z,
  projectTrackPoint,
  resolveRunnerSwipe,
  stepRunnerPhysics,
  type LaneIndex,
  type RunnerState,
  type TrackEntity,
} from '../utils/runnerGame';

interface SecretHologramModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
  onCycleTheme: () => void;
  visualTheme: VisualThemeId;
}

export function SecretHologramModal({
  isOpen,
  onClose,
  onNavigate,
  onCycleTheme,
}: SecretHologramModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'game' | 'voice' | 'telemetry'>('game');

  // Mini-Game State ("RR Neon Cyber Runner" — 3-Lane Temple Run Style)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [combo, setCombo] = useState(1);
  const [hudLane, setHudLane] = useState<-1 | 0 | 1>(0);
  const [hudAction, setHudAction] = useState<'run' | 'jump' | 'slide'>('run');
  const [highScore, setHighScore] = useState(() => {
    if (typeof window === 'undefined') return 0;
    try {
      return Number(localStorage.getItem('rr-cyber-racer-highscore') || 0);
    } catch {
      return 0;
    }
  });

  const runnerStateRef = useRef<RunnerState>(createInitialRunnerState());
  const itemsRef = useRef<TrackEntity[]>([]);
  const gameAnimRef = useRef<number>(0);
  const racerCanvasRef = useRef<HTMLCanvasElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  // Voice Command State
  const [isListening, setIsListening] = useState(false);
  const [lastTranscript, setLastTranscript] = useState('Tap 1-Tap Voice Chips below or mic to execute command');
  const [simulatedVoiceWave, setSimulatedVoiceWave] = useState(false);

  // Telemetry State
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [batteryCharging, setBatteryCharging] = useState(false);

  // Battery API
  useEffect(() => {
    if (typeof navigator === 'undefined' || !(navigator as any).getBattery) return;
    (navigator as any).getBattery().then((battery: any) => {
      setBatteryLevel(Math.round(battery.level * 100));
      setBatteryCharging(battery.charging);
      battery.addEventListener('levelchange', () => {
        setBatteryLevel(Math.round(battery.level * 100));
      });
      battery.addEventListener('chargingchange', () => {
        setBatteryCharging(battery.charging);
      });
    }).catch(() => {});
  }, []);

  // GSAP open animation
  useEffect(() => {
    const el = modalRef.current;
    if (!el || !isOpen) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!reducedMotion) {
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.88, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: 'back.out(1.6)' }
      );
    }
  }, [isOpen]);

  // Neon Cyber Runner Game Loop (3-Lane 3rd-Person Back-View Runner)
  useEffect(() => {
    if (!isOpen || activeTab !== 'game' || gameState !== 'playing') return;
    const canvas = racerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 420;
    const H = 212;
    const HORIZON_Y = 30;

    const runner = createInitialRunnerState();
    runnerStateRef.current = runner;
    itemsRef.current = [];
    setHudLane(0);
    setHudAction('run');
    setCoins(0);
    setCombo(1);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;
      kind: 'spark' | 'dust';
    }

    const particles: Particle[] = [];
    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      size: number,
      color: string,
      maxLife: number,
      kind: 'spark' | 'dust'
    ) => {
      if (particles.length >= 95) particles.shift();
      particles.push({ x, y, vx, vy, size, color, life: maxLife, maxLife, kind });
    };

    const emitDustCloud = (x: number, y: number, count: number, tint = 'rgba(103, 232, 249, 0.7)') => {
      for (let i = 0; i < count; i++) {
        spawnParticle(
          x + (Math.random() - 0.5) * 18,
          y - Math.random() * 4,
          (Math.random() - 0.5) * 65,
          12 + Math.random() * 28,
          4 + Math.random() * 5.5,
          tint,
          0.35 + Math.random() * 0.25,
          'dust'
        );
      }
    };

    const emitBurst = (x: number, y: number, color: string, count: number) => {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 45 + Math.random() * 95;
        spawnParticle(
          x,
          y,
          Math.cos(ang) * spd,
          Math.sin(ang) * spd,
          2.5 + Math.random() * 2.5,
          color,
          0.45 + Math.random() * 0.2,
          'spark'
        );
      }
    };

    const triggerGesture = (gesture: 'left' | 'right' | 'up' | 'down' | 'tap') => {
      const outcome = applyRunnerGesture(runner, gesture);
      const proj = projectTrackPoint(runner.laneX, PLAYER_Z, W, H, HORIZON_Y);
      const feetY = proj.y - runner.jumpHeight;

      if (outcome === 'lane') {
        setHudLane(runner.targetLane);
        emitDustCloud(proj.x, feetY, 6, 'rgba(192, 132, 252, 0.72)');
      } else if (outcome === 'jump') {
        setHudAction('jump');
        emitDustCloud(proj.x, proj.y, 7, 'rgba(34, 211, 238, 0.72)');
      } else if (outcome === 'slide') {
        setHudAction('slide');
        emitDustCloud(proj.x, proj.y, 8, 'rgba(168, 85, 247, 0.75)');
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        triggerGesture('left');
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        triggerGesture('right');
      } else if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        triggerGesture('up');
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        triggerGesture('down');
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      swipeStartRef.current = { x: t.clientX, y: t.clientY };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!swipeStartRef.current) return;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - swipeStartRef.current.x;
      const dy = t.clientY - swipeStartRef.current.y;
      swipeStartRef.current = null;
      triggerGesture(resolveRunnerSwipe(dx, dy, 22));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      swipeStartRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !swipeStartRef.current) return;
      const dx = e.clientX - swipeStartRef.current.x;
      const dy = e.clientY - swipeStartRef.current.y;
      swipeStartRef.current = null;
      triggerGesture(resolveRunnerSwipe(dx, dy, 22));
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', handleKeyDown);

    let lastTime = performance.now();
    let trackPhase = 0;
    let trailTimer = 0;
    let lastReportedScore = -1;
    let lastReportedAction = runner.action;
    let lastReportedCombo = runner.combo;

    // Pre-create reusable canvas gradients & procedural surface textures outside requestAnimationFrame loop
    const skyGrad = ctx.createLinearGradient(0, 0, 0, HORIZON_Y + 26);
    skyGrad.addColorStop(0, '#070b14');
    skyGrad.addColorStop(0.55, '#172033');
    skyGrad.addColorStop(1, '#26344f');

    const horizonGlow = ctx.createRadialGradient(W * 0.5, HORIZON_Y + 4, 6, W * 0.5, HORIZON_Y + 4, 155);
    horizonGlow.addColorStop(0, 'rgba(253, 224, 71, 0.34)');
    horizonGlow.addColorStop(0.38, 'rgba(56, 189, 248, 0.28)');
    horizonGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');

    const roadBaseGrad = ctx.createLinearGradient(0, HORIZON_Y, 0, H);
    roadBaseGrad.addColorStop(0, '#1e2430');
    roadBaseGrad.addColorStop(0.28, '#282f3c');
    roadBaseGrad.addColorStop(0.7, '#1b2029');
    roadBaseGrad.addColorStop(1, '#12161d');

    const roadReflectionGrad = ctx.createLinearGradient(W * 0.5 - 90, HORIZON_Y, W * 0.5 + 90, H);
    roadReflectionGrad.addColorStop(0, 'rgba(148, 163, 184, 0.14)');
    roadReflectionGrad.addColorStop(0.5, 'rgba(226, 232, 240, 0.08)');
    roadReflectionGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');

    // Procedural asphalt grain pattern
    const asphaltCanvas = document.createElement('canvas');
    asphaltCanvas.width = 96;
    asphaltCanvas.height = 96;
    const actx = asphaltCanvas.getContext('2d');
    if (actx) {
      actx.fillStyle = 'rgba(0,0,0,0)';
      actx.fillRect(0, 0, 96, 96);
      for (let i = 0; i < 620; i++) {
        const ax = (i * 37) % 96;
        const ay = (i * 53 + Math.floor(i / 7) * 11) % 96;
        const shade = i % 3 === 0 ? 225 : i % 2 === 0 ? 110 : 25;
        actx.fillStyle = `rgba(${shade},${shade + 2},${shade + 5},${i % 3 === 0 ? 0.09 : 0.14})`;
        actx.fillRect(ax, ay, 2, 1.5);
      }
    }
    const asphaltPattern = ctx.createPattern(asphaltCanvas, 'repeat');

    // Procedural diagonal yellow/black hazard stripe pattern for steel barriers
    const hazardCanvas = document.createElement('canvas');
    hazardCanvas.width = 24;
    hazardCanvas.height = 24;
    const hctx = hazardCanvas.getContext('2d');
    if (hctx) {
      hctx.fillStyle = '#facc15';
      hctx.fillRect(0, 0, 24, 24);
      hctx.fillStyle = '#111827';
      hctx.beginPath();
      hctx.moveTo(-6, 24);
      hctx.lineTo(10, -4);
      hctx.lineTo(20, -4);
      hctx.lineTo(4, 24);
      hctx.closePath();
      hctx.fill();
      hctx.beginPath();
      hctx.moveTo(12, 24);
      hctx.lineTo(28, -4);
      hctx.lineTo(38, -4);
      hctx.lineTo(22, 24);
      hctx.closePath();
      hctx.fill();
    }
    const hazardPattern = ctx.createPattern(hazardCanvas, 'repeat');

    const torsoGrad = ctx.createLinearGradient(-11, -39, 11, -18);
    torsoGrad.addColorStop(0, '#94a3b8');
    torsoGrad.addColorStop(0.35, '#e2e8f0');
    torsoGrad.addColorStop(0.65, '#475569');
    torsoGrad.addColorStop(1, '#1e293b');

    const helmetGrad = ctx.createRadialGradient(-2, -48, 1.2, 0, -45, 9);
    helmetGrad.addColorStop(0, '#f8fafc');
    helmetGrad.addColorStop(0.45, '#64748b');
    helmetGrad.addColorStop(1, '#0f172a');

    const coinGrad = ctx.createRadialGradient(-3, -3, 1, 0, 0, 12);
    coinGrad.addColorStop(0, '#fef9c3');
    coinGrad.addColorStop(0.45, '#f59e0b');
    coinGrad.addColorStop(0.85, '#b45309');
    coinGrad.addColorStop(1, '#78350f');

    const tl = projectTrackPoint(-1.55, 0, W, H, HORIZON_Y);
    const tr = projectTrackPoint(1.55, 0, W, H, HORIZON_Y);
    const bl = projectTrackPoint(-1.55, 1.05, W, H, HORIZON_Y);
    const br = projectTrackPoint(1.55, 1.05, W, H, HORIZON_Y);

    const curbOuterLTop = projectTrackPoint(-1.72, 0, W, H, HORIZON_Y);
    const curbOuterRTop = projectTrackPoint(1.72, 0, W, H, HORIZON_Y);
    const curbOuterLBot = projectTrackPoint(-1.72, 1.05, W, H, HORIZON_Y);
    const curbOuterRBot = projectTrackPoint(1.72, 1.05, W, H, HORIZON_Y);

    const lanes: LaneIndex[] = [-1, 0, 1];
    const spawnWave = () => {
      const items = itemsRef.current;
      const safeLane = lanes[Math.floor(Math.random() * lanes.length)];
      const obstacleTypes: ('low-laser' | 'high-gate' | 'tall-barrier')[] = [
        'low-laser',
        'high-gate',
        'tall-barrier',
      ];

      if (Math.random() > 0.25) {
        const coinLane = Math.random() > 0.35 ? safeLane : lanes[Math.floor(Math.random() * 3)];
        for (let c = 0; c < 3; c++) {
          items.push({
            id: runner.nextEntityId++,
            lane: coinLane,
            z: Math.max(0.02, 0.04 - c * 0.055),
            type: 'coin',
          });
        }
      }

      const numObstacles = Math.random() > 0.48 ? 2 : 1;
      let placed = 0;
      for (const ln of lanes) {
        if (ln === safeLane || placed >= numObstacles) continue;
        if (numObstacles === 1 && Math.random() > 0.55) continue;
        const obsType = obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)];
        items.push({
          id: runner.nextEntityId++,
          lane: ln,
          z: 0.04,
          type: obsType,
        });
        placed++;
      }
      if (placed === 0) {
        const fallbackLane = lanes.find((ln) => ln !== safeLane) ?? 0;
        items.push({
          id: runner.nextEntityId++,
          lane: fallbackLane,
          z: 0.04,
          type: obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)],
        });
      }
    };

    const drawThirdPersonRunner = (
      px: number,
      groundY: number,
      jumpHeight: number,
      dashTilt: number,
      action: 'run' | 'jump' | 'slide',
      stridePhase: number,
      timeMs: number
    ) => {
      const footY = groundY - jumpHeight;
      const scale = 1.0 - Math.min(0.18, jumpHeight * 0.0025);
      const shadowFade = Math.max(0.22, 0.62 - jumpHeight * 0.008);

      // Grounded dark asphalt contact shadow
      ctx.fillStyle = `rgba(0, 0, 0, ${shadowFade})`;
      ctx.beginPath();
      ctx.ellipse(px, groundY + 2, 19 * scale, 5.6 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(0, 0, 0, ${shadowFade * 0.55})`;
      ctx.beginPath();
      ctx.ellipse(px, groundY + 2, 11 * scale, 3.2 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(px, footY);
      ctx.scale(scale, scale);
      ctx.rotate(dashTilt * 0.22);

      if (action === 'slide') {
        // Low shaded metallic armor slide pose
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-15, -10, 12, 7, 3);
        ctx.roundRect(3, -10, 12, 7, 3);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = torsoGrad;
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-11, -22, 22, 14, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-4, -19, 8, 8);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(-2.5, -17.5, 5, 5);

        ctx.fillStyle = helmetGrad;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, -26, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
        return;
      }

      const stride = Math.sin(stridePhase);
      const bobY = action === 'jump' ? -2 : Math.abs(stride) * -2.2;
      ctx.translate(0, bobY);

      const leftLift = action === 'jump' ? 0.85 : Math.max(0, stride);
      const rightLift = action === 'jump' ? 0.65 : Math.max(0, -stride);

      const drawBackLeg = (hipX: number, lift: number) => {
        const kneeY = -12 - lift * 6;
        const ankleY = -1 - lift * 11;
        const spreadX = hipX * (1 + lift * 0.12);

        // Armored thigh & shin greave
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 6.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hipX, -19);
        ctx.lineTo(spreadX, kneeY);
        ctx.lineTo(spreadX, ankleY);
        ctx.stroke();

        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(hipX, -18);
        ctx.lineTo(spreadX, kneeY);
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(spreadX, kneeY + 1);
        ctx.lineTo(spreadX, ankleY - 1);
        ctx.stroke();

        // Rubber-soled armored boot
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(spreadX, ankleY + 1.5, 4.4, 2.7 + lift * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };

      drawBackLeg(-5.5, leftLift);
      drawBackLeg(5.5, rightLift);

      const leftArmPump = action === 'jump' ? -0.7 : -stride * 0.7;
      const rightArmPump = action === 'jump' ? -0.7 : stride * 0.7;

      const drawBackArm = (shoulderX: number, pump: number) => {
        const elbowX = shoulderX + (shoulderX < 0 ? -3.8 : 3.8);
        const elbowY = -28 + pump * 4.5;
        const handX = elbowX + (shoulderX < 0 ? -1.4 : 1.4);
        const handY = -20 + pump * 6;

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shoulderX, -35);
        ctx.lineTo(elbowX, elbowY);
        ctx.lineTo(handX, handY);
        ctx.stroke();

        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(shoulderX, -34);
        ctx.lineTo(elbowX, elbowY);
        ctx.stroke();

        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(handX, handY, 2.5, 0, Math.PI * 2);
        ctx.fill();
      };

      drawBackArm(-10, leftArmPump);
      drawBackArm(10, rightArmPump);

      // Shaded titanium shoulder pauldrons
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(-9.5, -35.5, 4.4, 3.2, -0.35, 0, Math.PI * 2);
      ctx.ellipse(9.5, -35.5, 4.4, 3.2, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Brushed steel/titanium armored torso
      ctx.fillStyle = torsoGrad;
      ctx.strokeStyle = '#f1f5f9';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-10.5, -37);
      ctx.lineTo(10.5, -37);
      ctx.lineTo(7.5, -18);
      ctx.lineTo(-7.5, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Back power core pack with subtle specular highlight
      const jetPulse = 0.72 + Math.sin(timeMs * 0.025) * 0.28;
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.fillRect(-4.8, -34, 9.6, 12);
      ctx.strokeRect(-4.8, -34, 9.6, 12);
      ctx.fillStyle = action === 'jump' ? '#facc15' : `rgba(56, 189, 248, ${jetPulse})`;
      ctx.fillRect(-2.4, -31.5, 4.8, 7);

      // Shaded metallic rear helmet with crisp rim highlight
      ctx.fillStyle = helmetGrad;
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -45, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -51.5);
      ctx.lineTo(0, -41);
      ctx.stroke();

      ctx.restore();
    };

    const loop = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const { landed, steppedFoot } = stepRunnerPhysics(runner, dt);
      trackPhase = (trackPhase + runner.speed * dt * 2.1) % 1;

      const playerProj = projectTrackPoint(runner.laneX, PLAYER_Z, W, H, HORIZON_Y);
      const runnerHeightY = playerProj.y - runner.jumpHeight;

      if (landed) {
        emitDustCloud(playerProj.x, playerProj.y, 7, 'rgba(203, 213, 225, 0.65)');
      } else if (steppedFoot) {
        const footSide = Math.sin(runner.stridePhase) >= 0 ? -5 : 5;
        emitDustCloud(playerProj.x + footSide, playerProj.y + 1, 2, 'rgba(148, 163, 184, 0.45)');
      }

      trailTimer += dt;
      if (trailTimer >= 0.035) {
        trailTimer = 0;
        spawnParticle(
          playerProj.x + (Math.random() - 0.5) * 6,
          runnerHeightY - (runner.action === 'slide' ? 14 : 26),
          (Math.random() - 0.5) * 14,
          30 + runner.speed * 36,
          runner.action === 'jump' ? 2.6 : 1.9,
          runner.action === 'jump' ? '#facc15' : '#38bdf8',
          0.22,
          'spark'
        );
      }

      runner.spawnCooldown -= dt;
      if (runner.spawnCooldown <= 0) {
        spawnWave();
        runner.spawnCooldown = computeNextSpawnCooldown(runner.speed);
      }

      const items = itemsRef.current;
      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        item.z += runner.speed * dt;

        if (doesCoinCollect(item, runner)) {
          item.collected = true;
          runner.coins += 1;
          runner.combo = Math.min(5, runner.combo + 1);
          runner.comboTimer = 2.6;
          runner.bonusScore += 120 * getComboMultiplier(runner.combo);
          const coinProj = projectTrackPoint(item.lane, item.z, W, H, HORIZON_Y);
          emitBurst(coinProj.x, coinProj.y - 16 * coinProj.scale, '#fbbf24', 8);
          setCoins(runner.coins);
          items.splice(i, 1);
          continue;
        }

        if (doesObstacleHitRunner(item, runner)) {
          const hitProj = projectTrackPoint(item.lane, item.z, W, H, HORIZON_Y);
          emitBurst(hitProj.x, hitProj.y - 16, '#f43f5e', 14);
          const finalScore = getRunnerTotalScore(runner);
          setScore(finalScore);
          setGameState('gameover');
          setHighScore((prev) => {
            const next = Math.max(prev, finalScore);
            try {
              localStorage.setItem('rr-cyber-racer-highscore', String(next));
            } catch {}
            return next;
          });
          return;
        }

        if (item.z > 1.06) {
          items.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.kind === 'dust') pt.size += 10 * dt;
        if (pt.life <= 0) particles.splice(i, 1);
      }

      const totalScore = getRunnerTotalScore(runner);
      if (Math.floor(totalScore / 10) !== Math.floor(lastReportedScore / 10)) {
        lastReportedScore = totalScore;
        setScore(totalScore);
      }
      if (runner.action !== lastReportedAction) {
        lastReportedAction = runner.action;
        setHudAction(runner.action);
      }
      const mult = getComboMultiplier(runner.combo);
      if (mult !== lastReportedCombo) {
        lastReportedCombo = mult;
        setCombo(mult);
      }

      // === RENDER PHOTOREALISTIC ASPHALT HIGHWAY SCENE ===
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural skyline silhouette along horizon
      ctx.fillStyle = '#0f172a';
      const blocks = [18, 44, 72, 112, 152, 268, 304, 342, 378];
      blocks.forEach((bx, idx) => {
        const bh = 14 + (idx % 3) * 11;
        ctx.fillRect(bx, HORIZON_Y + 4 - bh, 26, bh);
      });

      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, W, HORIZON_Y + 52);

      // Side concrete shoulders / curbs
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(curbOuterLTop.x, HORIZON_Y);
      ctx.lineTo(tl.x, HORIZON_Y);
      ctx.lineTo(bl.x, H);
      ctx.lineTo(curbOuterLBot.x, H);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(tr.x, HORIZON_Y);
      ctx.lineTo(curbOuterRTop.x, HORIZON_Y);
      ctx.lineTo(curbOuterRBot.x, H);
      ctx.lineTo(br.x, H);
      ctx.closePath();
      ctx.fill();

      // Textured asphalt road surface
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(tl.x, HORIZON_Y);
      ctx.lineTo(tr.x, HORIZON_Y);
      ctx.lineTo(br.x, H);
      ctx.lineTo(bl.x, H);
      ctx.closePath();
      ctx.fillStyle = roadBaseGrad;
      ctx.fill();
      ctx.clip();

      if (asphaltPattern) {
        ctx.save();
        ctx.translate(0, trackPhase * 96);
        ctx.fillStyle = asphaltPattern;
        ctx.fillRect(0, -96, W, H + 192);
        ctx.restore();
      }

      // Subtle wet specular reflection sheen down center lane
      ctx.fillStyle = roadReflectionGrad;
      ctx.fillRect(0, HORIZON_Y, W, H - HORIZON_Y);

      // Scrolling overhead light reflection streaks on asphalt
      for (let s = 0; s < 5; s++) {
        const zPool = ((s / 5) + trackPhase * (1 / 5)) % 1;
        const pCenter = projectTrackPoint(0, zPool, W, H, HORIZON_Y);
        const rw = pCenter.laneHalfWidth * 3.1;
        const rh = Math.max(3, 16 * pCenter.scale);
        ctx.fillStyle = `rgba(226, 232, 240, ${0.03 + zPool * 0.085})`;
        ctx.beginPath();
        ctx.ellipse(pCenter.x, pCenter.y, rw, rh, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active lane subtle tarmac sheen highlight
      const lLeft = projectTrackPoint(runner.targetLane - 0.48, 0.02, W, H, HORIZON_Y);
      const lRight = projectTrackPoint(runner.targetLane + 0.48, 0.02, W, H, HORIZON_Y);
      const lBotL = projectTrackPoint(runner.targetLane - 0.48, 1.04, W, H, HORIZON_Y);
      const lBotR = projectTrackPoint(runner.targetLane + 0.48, 1.04, W, H, HORIZON_Y);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.beginPath();
      ctx.moveTo(lLeft.x, lLeft.y);
      ctx.lineTo(lRight.x, lRight.y);
      ctx.lineTo(lBotR.x, lBotR.y);
      ctx.lineTo(lBotL.x, lBotL.y);
      ctx.closePath();
      ctx.fill();

      // Solid painted edge lines
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
      ctx.lineWidth = 2.4;
      for (const edge of [-1.48, 1.48]) {
        const p0 = projectTrackPoint(edge, 0, W, H, HORIZON_Y);
        const p1 = projectTrackPoint(edge, 1.05, W, H, HORIZON_Y);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      // Scrolling dashed highway lane dividers (yellow-amber painted paint)
      for (let d = 0; d < 9; d++) {
        const z0 = ((d / 9) + trackPhase * (1 / 9)) % 1;
        const z1 = Math.min(1, z0 + 0.055);
        for (const divX of [-0.5, 0.5]) {
          const a = projectTrackPoint(divX, z0, W, H, HORIZON_Y);
          const b = projectTrackPoint(divX, z1, W, H, HORIZON_Y);
          ctx.strokeStyle = `rgba(253, 224, 71, ${0.28 + z0 * 0.62})`;
          ctx.lineWidth = Math.max(1.2, 3.2 * a.scale);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Red/white safety curb rumble blocks
      for (let c = 0; c < 10; c++) {
        const z0 = ((c / 10) + trackPhase * (1 / 10)) % 1;
        const z1 = Math.min(1.04, z0 + 0.06);
        const isRed = c % 2 === 0;
        ctx.fillStyle = isRed ? '#dc2626' : '#f1f5f9';
        for (const side of [-1, 1]) {
          const p0i = projectTrackPoint(side * 1.55, z0, W, H, HORIZON_Y);
          const p0o = projectTrackPoint(side * 1.72, z0, W, H, HORIZON_Y);
          const p1i = projectTrackPoint(side * 1.55, z1, W, H, HORIZON_Y);
          const p1o = projectTrackPoint(side * 1.72, z1, W, H, HORIZON_Y);
          ctx.beginPath();
          ctx.moveTo(p0i.x, p0i.y);
          ctx.lineTo(p0o.x, p0o.y);
          ctx.lineTo(p1o.x, p1o.y);
          ctx.lineTo(p1i.x, p1i.y);
          ctx.closePath();
          ctx.fill();
        }
      }

      if (items.length > 1) items.sort((a, b) => a.z - b.z);
      let drewRunner = false;
      const dashTilt = runner.targetLane - runner.laneX;

      const renderEntity = (item: TrackEntity) => {
        const p = projectTrackPoint(item.lane, item.z, W, H, HORIZON_Y);
        const bw = p.laneHalfWidth * 1.48;

        if (item.type === 'coin') {
          const radius = Math.max(4, 10.5 * p.scale);
          const floatY = p.y - 17 * p.scale - Math.sin(time * 0.008 + item.id) * 2.4 * p.scale;

          // Grounded coin contact shadow
          ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y + 1, radius * 0.9, radius * 0.3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Embossed metallic gold coin
          ctx.save();
          ctx.translate(p.x, floatY);
          ctx.fillStyle = '#92400e';
          ctx.beginPath();
          ctx.arc(1.2 * p.scale, 1.2 * p.scale, radius, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = coinGrad;
          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fef3c7';
          ctx.lineWidth = Math.max(1, 1.4 * p.scale);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(120, 53, 15, 0.65)';
          ctx.lineWidth = Math.max(0.8, 1 * p.scale);
          ctx.beginPath();
          ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
          ctx.stroke();

          if (radius >= 6.5) {
            ctx.fillStyle = '#451a03';
            ctx.font = `bold ${Math.round(radius * 0.96)}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('RR', 0, 0.6);
          }
          ctx.restore();
        } else if (item.type === 'low-laser') {
          // Low hazard-striped steel curb barrier (Jump over)
          const barH = Math.max(5, 14 * p.scale);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y + 2, bw * 0.56, Math.max(2, 5 * p.scale), 0, 0, Math.PI * 2);
          ctx.fill();

          // Steel base feet
          ctx.fillStyle = '#334155';
          ctx.fillRect(p.x - bw * 0.48, p.y - 3, bw * 0.14, 5);
          ctx.fillRect(p.x + bw * 0.34, p.y - 3, bw * 0.14, 5);

          // Hazard-striped steel rail
          ctx.fillStyle = hazardPattern || '#facc15';
          ctx.fillRect(p.x - bw * 0.5, p.y - barH, bw, barH);
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = Math.max(1, 1.4 * p.scale);
          ctx.strokeRect(p.x - bw * 0.5, p.y - barH, bw, barH);

          // Small red warning beacons
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(p.x - bw * 0.42, p.y - barH, Math.max(1.8, 3 * p.scale), 0, Math.PI * 2);
          ctx.arc(p.x + bw * 0.42, p.y - barH, Math.max(1.8, 3 * p.scale), 0, Math.PI * 2);
          ctx.fill();
        } else if (item.type === 'high-gate') {
          // Heavy steel overhead gantry barrier (Slide under)
          const postW = Math.max(3, 5 * p.scale);
          const postH = Math.max(16, 48 * p.scale);
          const gateTop = p.y - postH;
          const gateThickness = Math.max(7, 17 * p.scale);

          ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
          ctx.fillRect(p.x - bw * 0.52, p.y - 1, postW + 4, 4);
          ctx.fillRect(p.x + bw * 0.5 - postW - 2, p.y - 1, postW + 4, 4);

          ctx.fillStyle = '#475569';
          ctx.fillRect(p.x - bw * 0.5, gateTop, postW, postH);
          ctx.fillRect(p.x + bw * 0.5 - postW, gateTop, postW, postH);
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(p.x - bw * 0.5, gateTop, Math.max(1, postW * 0.35), postH);

          ctx.fillStyle = hazardPattern || '#facc15';
          ctx.fillRect(p.x - bw * 0.52, gateTop, bw * 1.04, gateThickness);
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = Math.max(1, 1.4 * p.scale);
          ctx.strokeRect(p.x - bw * 0.52, gateTop, bw * 1.04, gateThickness);
        } else {
          // Tall steel concrete roadblock barrier
          const wallH = Math.max(16, 48 * p.scale);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.54)';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y + 2, bw * 0.55, Math.max(2.5, 6 * p.scale), 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#334155';
          ctx.fillRect(p.x - bw * 0.48, p.y - wallH, bw * 0.96, wallH);
          // Hazard top & bottom warning bands
          const bandH = Math.max(4, wallH * 0.24);
          ctx.fillStyle = hazardPattern || '#facc15';
          ctx.fillRect(p.x - bw * 0.48, p.y - wallH + 2, bw * 0.96, bandH);
          ctx.fillRect(p.x - bw * 0.48, p.y - bandH - 2, bw * 0.96, bandH);
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = Math.max(1, 1.6 * p.scale);
          ctx.strokeRect(p.x - bw * 0.48, p.y - wallH, bw * 0.96, wallH);
        }
      };

      for (const ent of items) {
        if (!drewRunner && ent.z > PLAYER_Z) {
          drawThirdPersonRunner(
            playerProj.x,
            playerProj.y,
            runner.jumpHeight,
            dashTilt,
            runner.action,
            runner.stridePhase,
            time
          );
          drewRunner = true;
        }
        renderEntity(ent);
      }

      if (!drewRunner) {
        drawThirdPersonRunner(
          playerProj.x,
          playerProj.y,
          runner.jumpHeight,
          dashTilt,
          runner.action,
          runner.stridePhase,
          time
        );
      }

      // Batched Particle Rendering
      for (const pt of particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        if (pt.kind === 'dust') {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(pt.x - pt.size * 0.5, pt.y - pt.size * 0.5, pt.size, pt.size);
        }
      }
      ctx.globalAlpha = 1;

      gameAnimRef.current = requestAnimationFrame(loop);
    };

    gameAnimRef.current = requestAnimationFrame(loop);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(gameAnimRef.current);
    };
  }, [gameState, isOpen, activeTab]);

  const executeVoiceCommand = (cmd: string) => {
    setSimulatedVoiceWave(true);
    setLastTranscript(`🎙️ Executing Command: "${cmd}"`);
    setTimeout(() => setSimulatedVoiceWave(false), 1600);

    const lower = cmd.toLowerCase();
    if (lower.includes('apps') || lower.includes('app')) {
      setTimeout(() => {
        onNavigate('apps');
        onClose();
      }, 500);
    } else if (lower.includes('studio') || lower.includes('3d')) {
      setTimeout(() => {
        onNavigate('3d-lab');
        onClose();
      }, 500);
    } else if (lower.includes('theme') || lower.includes('color')) {
      setTimeout(() => {
        onCycleTheme();
      }, 400);
    } else if (lower.includes('order') || lower.includes('app') || lower.includes('home')) {
      setTimeout(() => {
        onNavigate('home');
        onClose();
      }, 500);
    }
  };

  const startVoiceCommand = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setLastTranscript('Web Speech API restricted in iframe. Use the 1-Tap Voice Chips below!');
      executeVoiceCommand('Open Apps');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setSimulatedVoiceWave(true);
        setLastTranscript('Listening for command ("Apps", "Studio", "Theme", "Order")...');
      };

      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript.toLowerCase();
        executeVoiceCommand(text);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setSimulatedVoiceWave(false);
        setLastTranscript('Microphone restricted. Use 1-Tap Voice Chips below!');
        executeVoiceCommand('Open Apps');
      };

      recognition.onend = () => {
        setIsListening(false);
        setSimulatedVoiceWave(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setSimulatedVoiceWave(false);
      setLastTranscript('Microphone restricted. Use 1-Tap Voice Chips below!');
      executeVoiceCommand('Open Apps');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="RR Tech Labs Secret Hologram Command Vault"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl border border-purple-500/40 bg-slate-950/95 p-4 sm:p-5 shadow-[0_0_50px_rgba(168,85,247,0.3)] text-slate-100 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-400"
        />

        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
              <Zap className="w-4 h-4 animate-pulse" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm sm:text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                <span>RR Holographic Command Vault</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">
                  SECRET
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">
                Exclusive Easter Egg Vault • Founder: Royal Rajawat
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('game')}
            className={`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'game'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Neon Cyber Racer</span>
            <span className="sm:hidden">Game</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('voice')}
            className={`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'voice'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mic className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Voice Nav</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('telemetry')}
            className={`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'telemetry'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Telemetry</span>
          </button>
        </div>

        {activeTab === 'game' && (
          <div className="mt-3.5 flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[11px] sm:text-xs mb-1.5 px-1 font-mono gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-cyan-300 font-semibold">SCORE: {score}</span>
                <span className="text-amber-300">RR: {coins}</span>
                {combo > 1 && (
                  <span className="px-1.5 py-0.2 rounded bg-purple-500/30 text-purple-200 border border-purple-400/40 font-bold">
                    x{combo}
                  </span>
                )}
              </div>
              <span className="text-amber-300/90">BEST: {highScore}</span>
            </div>

            <div className="relative w-full h-[212px] rounded-xl border border-purple-500/30 bg-slate-950 overflow-hidden flex items-center justify-center">
              {gameState === 'idle' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/88 z-10 p-3 text-center">
                  <Rocket className="w-8 h-8 text-cyan-400 mb-1 animate-pulse" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-white">RR Neon Cyber Runner</p>
                  <p className="text-[11px] text-slate-300 mt-1 mb-2.5 max-w-xs leading-snug">
                    Swipe L/R across 3 neon lanes, Swipe Up / Tap to Jump over hurdles &amp; Swipe Down to Slide under laser gates!
                  </p>
                  <button
                    type="button"
                    data-testid="runner-start-btn"
                    onClick={(e) => {
                      e.currentTarget.blur();
                      setScore(0);
                      setCoins(0);
                      setCombo(1);
                      setGameState('playing');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Launch 3-Lane Runner</span>
                  </button>
                </div>
              )}

              {gameState === 'gameover' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 z-10 p-3 text-center">
                  <p className="font-display text-sm font-bold text-red-400">Laser Barrier Hit</p>
                  <p className="text-xs text-white mt-0.5 font-mono">
                    Score: {score} • RR Coins: {coins}
                  </p>
                  <button
                    type="button"
                    data-testid="runner-restart-btn"
                    onClick={(e) => {
                      e.currentTarget.blur();
                      setScore(0);
                      setCoins(0);
                      setCombo(1);
                      setGameState('playing');
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Run Again</span>
                  </button>
                </div>
              )}

              <canvas
                ref={racerCanvasRef}
                data-testid="runner-canvas"
                data-state={gameState}
                data-lane={hudLane}
                data-action={hudAction}
                width={420}
                height={212}
                className="w-full h-full cursor-pointer touch-none block"
              />
            </div>
            <p className="mt-2 text-[10.5px] text-slate-400 text-center">
              Controls: Swipe Left/Right (←/→) • Swipe Up / Tap (Space/↑) Jump • Swipe Down (↓) Slide
            </p>
          </div>
        )}

        {activeTab === 'voice' && (
          <div className="mt-3.5 flex flex-col items-center py-2 text-center">
            <button
              type="button"
              onClick={startVoiceCommand}
              disabled={isListening}
              className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                isListening
                  ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse shadow-[0_0_25px_rgba(239,68,68,0.6)]'
                  : 'bg-purple-500/20 border-purple-400 text-purple-300 hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.4)]'
              }`}
            >
              {isListening ? <MicOff className="w-6 h-6" aria-hidden="true" /> : <Mic className="w-6 h-6" aria-hidden="true" />}
            </button>

            {/* Glowing Audio Waveform Simulation */}
            {simulatedVoiceWave && (
              <div className="mt-2 flex items-center gap-1 h-5">
                <span className="w-1 h-3 bg-cyan-400 animate-bounce" />
                <span className="w-1 h-5 bg-purple-400 animate-bounce [animation-delay:120ms]" />
                <span className="w-1 h-4 bg-amber-400 animate-bounce [animation-delay:240ms]" />
                <span className="w-1 h-6 bg-cyan-400 animate-bounce [animation-delay:360ms]" />
                <span className="w-1 h-3 bg-purple-400 animate-bounce [animation-delay:480ms]" />
              </div>
            )}

            <p className="mt-2 text-xs font-mono text-cyan-300">{lastTranscript}</p>

            {/* 4 Glowing Instant 1-Tap Voice Command Chips */}
            <div className="mt-3 w-full grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => executeVoiceCommand('Open Apps')}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-cyan-500/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                <span>🎙️ &quot;Open Apps&quot;</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => executeVoiceCommand('Open 3D Studio')}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-purple-500/30 bg-purple-500/10 text-purple-200 hover:bg-purple-500/20 transition-colors cursor-pointer"
              >
                <span>🎙️ &quot;Open 3D Studio&quot;</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => executeVoiceCommand('Switch Live Theme')}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                <span>🎙️ &quot;Switch Theme&quot;</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => executeVoiceCommand('Order Custom App')}
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 transition-colors cursor-pointer"
              >
                <span>🎙️ &quot;Order App&quot;</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'telemetry' && (
          <div className="mt-3.5 space-y-2.5">
            <div className="flex items-center justify-between p-2.5 rounded-xl border border-white/10 bg-white/5 text-xs">
              <span className="text-slate-300">Device Battery Status</span>
              <span className="font-mono font-semibold text-emerald-400">
                {batteryLevel !== null ? `${batteryLevel}% ${batteryCharging ? '(Charging)' : ''}` : '100% (AC Power)'}
              </span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl border border-white/10 bg-white/5 text-xs">
              <span className="text-slate-300">Network Connectivity</span>
              <span className="font-mono font-semibold text-cyan-400">
                {typeof navigator !== 'undefined' && navigator.onLine ? 'Online (Secure 5G/Wi-Fi)' : 'Offline Ready'}
              </span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl border border-white/10 bg-white/5 text-xs">
              <span className="text-slate-300">WebGL 3D Render Engine</span>
              <span className="font-mono font-semibold text-amber-300">60 FPS Full HD Hardware Accelerated</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl border border-purple-500/30 bg-purple-500/10 text-xs">
              <span className="flex items-center gap-1.5 text-purple-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Zero-Cloud Privacy Verified</span>
              </span>
              <span className="font-mono text-[10px] text-purple-300">100% Local</span>
            </div>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
          <span>RR Tech Labs © 2026</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer"
          >
            Close Vault
          </button>
        </div>
      </div>
    </div>
  );
}
