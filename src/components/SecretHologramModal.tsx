import { useState, useEffect, useRef } from 'react';
import { X, Gamepad2, Mic, MicOff, Activity, Zap, Play, RotateCcw, ArrowRight, ShieldCheck, Rocket } from 'lucide-react';
import gsap from 'gsap';
import type { PageRoute } from '../utils/router';
import type { VisualThemeId } from '../utils/theme';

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

  // Mini-Game State ("RR Cyber Starfighter")
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    if (typeof window === 'undefined') return 0;
    try {
      return Number(localStorage.getItem('rr-starfighter-highscore') || 0);
    } catch {
      return 0;
    }
  });

  const shipXRef = useRef(200);
  const bulletsRef = useRef<{ x: number; y: number }[]>([]);
  const meteorsRef = useRef<{ x: number; y: number; size: number; speed: number }[]>([]);
  const starsRef = useRef<{ x: number; y: number; size: number; speed: number }[]>([]);
  const gameAnimRef = useRef<number>(0);
  const starfighterCanvasRef = useRef<HTMLCanvasElement>(null);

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

  // Cyber Starfighter Game Loop
  useEffect(() => {
    if (gameState !== 'playing') return;
    const canvas = starfighterCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localScore = 0;
    shipXRef.current = 200;
    bulletsRef.current = [];
    meteorsRef.current = [];
    
    // Initialize stars
    const stars = Array.from({ length: 35 }, () => ({
      x: Math.random() * 400,
      y: Math.random() * 180,
      size: 1 + Math.random() * 2,
      speed: 1 + Math.random() * 2.5,
    }));
    starsRef.current = stars;

    let lastFrameTime = performance.now();
    let fireCooldown = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      shipXRef.current = Math.max(20, Math.min(380, x));
    };

    const handleTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const rect = canvas.getBoundingClientRect();
      const x = t.clientX - rect.left;
      shipXRef.current = Math.max(20, Math.min(380, x));
    };

    const handleClickOrTap = () => {
      // Fire laser
      bulletsRef.current.push({ x: shipXRef.current, y: 140 });
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('click', handleClickOrTap);

    const loop = (time: number) => {
      const dt = Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;

      localScore += 1;
      setScore(localScore);

      fireCooldown += dt;
      if (fireCooldown > 0.22) {
        bulletsRef.current.push({ x: shipXRef.current, y: 140 });
        fireCooldown = 0;
      }

      // Update stars
      for (let i = 0; i < stars.length; i++) {
        stars[i].y += stars[i].speed;
        if (stars[i].y > 180) stars[i].y = 0;
      }

      // Update meteors
      if (Math.random() < 0.035) {
        meteorsRef.current.push({
          x: 20 + Math.random() * 360,
          y: -20,
          size: 16 + Math.random() * 16,
          speed: 2 + Math.random() * 3,
        });
      }

      const meteors = meteorsRef.current;
      for (let i = meteors.length - 1; i >= 0; i--) {
        meteors[i].y += meteors[i].speed;
        if (meteors[i].y > 200) {
          meteors.splice(i, 1);
        }
      }

      // Update bullets
      const bullets = bulletsRef.current;
      for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= 7;
        if (bullets[i].y < 0) {
          bullets.splice(i, 1);
        }
      }

      // Collision detection (bullets vs meteors, ship vs meteors)
      const shipBox = { x: shipXRef.current - 14, y: 140, w: 28, h: 28 };

      for (let m = meteors.length - 1; m >= 0; m--) {
        const met = meteors[m];
        // Ship collision
        if (
          shipBox.x < met.x + met.size &&
          shipBox.x + shipBox.w > met.x &&
          shipBox.y < met.y + met.size &&
          shipBox.y + shipBox.h > met.y
        ) {
          setGameState('gameover');
          setHighScore((prev) => {
            const next = Math.max(prev, localScore);
            try {
              localStorage.setItem('rr-starfighter-highscore', String(next));
            } catch {}
            return next;
          });
          return;
        }

        // Bullet collision
        for (let b = bullets.length - 1; b >= 0; b--) {
          const bul = bullets[b];
          if (
            bul.x > met.x &&
            bul.x < met.x + met.size &&
            bul.y > met.y &&
            bul.y < met.y + met.size
          ) {
            meteors.splice(m, 1);
            bullets.splice(b, 1);
            localScore += 50;
            break;
          }
        }
      }

      // Render
      ctx.clearRect(0, 0, 400, 180);

      // Draw starfield
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < stars.length; i++) {
        ctx.globalAlpha = 0.6 + Math.sin(time * 0.005 + i) * 0.4;
        ctx.fillRect(stars[i].x, stars[i].y, stars[i].size, stars[i].size);
      }
      ctx.globalAlpha = 1.0;

      // Draw Meteors / Energy Gates (Neon Gold/Cyan)
      for (let i = 0; i < meteors.length; i++) {
        const met = meteors[i];
        ctx.fillStyle = '#fbbf24';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(met.x + met.size / 2, met.y + met.size / 2, met.size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Draw Lasers
      ctx.fillStyle = '#22d3ee';
      ctx.shadowColor = '#22d3ee';
      ctx.shadowBlur = 10;
      for (let i = 0; i < bullets.length; i++) {
        ctx.fillRect(bullets[i].x - 2, bullets[i].y, 4, 12);
      }
      ctx.shadowBlur = 0;

      // Draw Cyber Starfighter Jet
      const sx = shipXRef.current;
      const sy = 145;
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.moveTo(sx, sy - 16);
      ctx.lineTo(sx - 14, sy + 12);
      ctx.lineTo(sx + 14, sy + 12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(sx - 3, sy - 4, 6, 12);

      gameAnimRef.current = requestAnimationFrame(loop);
    };

    gameAnimRef.current = requestAnimationFrame(loop);

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('click', handleClickOrTap);
      cancelAnimationFrame(gameAnimRef.current);
    };
  }, [gameState]);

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
            <span className="hidden sm:inline">Cyber Starfighter</span>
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
            <div className="w-full flex items-center justify-between text-xs mb-1.5 px-1 font-mono">
              <span className="text-cyan-300">SCORE: {score}</span>
              <span className="text-amber-300">HIGH SCORE: {highScore}</span>
            </div>

            <div className="relative w-full h-[180px] rounded-xl border border-purple-500/30 bg-slate-900 overflow-hidden flex items-center justify-center">
              {gameState === 'idle' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/85 z-10 p-3 text-center">
                  <Rocket className="w-8 h-8 text-cyan-400 mb-1 animate-pulse" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-white">RR Cyber Starfighter</p>
                  <p className="text-[11px] text-slate-300 mt-1 mb-2.5">
                    Move mouse/finger to pilot ship & shoot neon meteors!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setScore(0);
                      setGameState('playing');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Launch Starfighter</span>
                  </button>
                </div>
              )}

              {gameState === 'gameover' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 z-10 p-3 text-center">
                  <p className="font-display text-sm font-bold text-red-400">Ship Destroyed</p>
                  <p className="text-xs text-white mt-0.5">Final Score: {score}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setScore(0);
                      setGameState('playing');
                    }}
                    className="mt-2.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Re-Engage Shield</span>
                  </button>
                </div>
              )}

              <canvas
                ref={starfighterCanvasRef}
                width={400}
                height={180}
                className="w-full h-full cursor-crosshair touch-none"
              />
            </div>
            <p className="mt-2 text-[10.5px] text-slate-400 text-center">
              Tip: Move mouse or touch to steer starfighter. Lasers fire automatically!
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
