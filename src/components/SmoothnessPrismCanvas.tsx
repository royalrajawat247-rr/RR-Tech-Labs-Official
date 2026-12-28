import { useEffect, useRef, useState } from 'react';
import type { PrismAccentPreset } from '../utils/projectEstimator';

interface SmoothnessPrismCanvasProps {
  accent: PrismAccentPreset;
  onRotationChange?: (degX: number, degY: number) => void;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

// 6-vertex octahedral glass prism (top apex, bottom apex, 4 equatorial corners)
const PRISM_VERTICES: readonly Vec3[] = [
  { x: 0, y: -1.15, z: 0 },
  { x: 0, y: 1.15, z: 0 },
  { x: 0.92, y: 0, z: 0 },
  { x: 0, y: 0, z: 0.92 },
  { x: -0.92, y: 0, z: 0 },
  { x: 0, y: 0, z: -0.92 },
];

const PRISM_FACES: readonly [number, number, number][] = [
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 5],
  [0, 5, 2],
  [1, 3, 2],
  [1, 4, 3],
  [1, 5, 4],
  [1, 2, 5],
];

const PRISM_EDGES: readonly [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 3], [3, 4], [4, 5], [5, 2],
];

function rotatePoint(p: Vec3, rx: number, ry: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

/**
 * Interactive touch-draggable 3D glass prism inside an AMOLED black dark studio.
 * Caps devicePixelRatio at 1.5 and pauses automatically on document.hidden or
 * prefers-reduced-motion.
 */
export function SmoothnessPrismCanvas({
  accent,
  onRotationChange,
}: SmoothnessPrismCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const stateRef = useRef({
    rx: 0.34,
    ry: 0.58,
    vx: 0,
    vy: 0.008,
    dragging: false,
    lastX: 0,
    lastY: 0,
    accent,
  });

  const onRotationChangeRef = useRef(onRotationChange);
  onRotationChangeRef.current = onRotationChange;

  useEffect(() => {
    stateRef.current.accent = accent;
  }, [accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let disposed = false;
    let w = 280;
    let h = 165;
    let lastEmit = 0;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const drawScene = (staticMode: boolean) => {
      const st = stateRef.current;

      if (!st.dragging && !staticMode) {
        st.rx += st.vx;
        st.ry += st.vy;
        st.vx *= 0.93;
        // Gently return to calm idle spin velocity
        st.vy = st.vy * 0.95 + 0.0065 * 0.05;
        st.rx = Math.max(-1.2, Math.min(1.2, st.rx));
      }

      const now = performance.now();
      if (onRotationChangeRef.current && now - lastEmit > 120) {
        lastEmit = now;
        const degX = Math.round(((st.rx * 180) / Math.PI) % 360);
        const degY = Math.round((((st.ry * 180) / Math.PI) % 360 + 360) % 360);
        onRotationChangeRef.current(degX, degY);
      }

      const { primaryRgb, secondaryRgb } = st.accent;

      // 1. Pure AMOLED #000000 studio backdrop
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);

      // Studio directional key-light & secondary rim light
      const keyGrad = ctx.createRadialGradient(w * 0.34, h * 0.2, 4, w * 0.48, h * 0.45, w * 0.65);
      keyGrad.addColorStop(0, `rgba(${primaryRgb}, 0.26)`);
      keyGrad.addColorStop(0.55, `rgba(${secondaryRgb}, 0.1)`);
      keyGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = keyGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft studio floor reflection shadow
      const shadowGrad = ctx.createRadialGradient(w * 0.5, h * 0.84, 2, w * 0.5, h * 0.84, w * 0.3);
      shadowGrad.addColorStop(0, `rgba(${primaryRgb}, 0.22)`);
      shadowGrad.addColorStop(0.5, `rgba(${secondaryRgb}, 0.08)`);
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.84, w * 0.32, h * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. Project 3D prism vertices
      const cx = w * 0.5;
      const cy = h * 0.47;
      const scale = Math.min(w, h) * 0.31;
      const camDist = 3.6;

      const rotated = PRISM_VERTICES.map((v) => rotatePoint(v, st.rx, st.ry));
      const projected = rotated.map((v) => {
        const zFactor = camDist / (camDist - v.z * 0.72);
        return {
          x: cx + v.x * scale * zFactor,
          y: cy + v.y * scale * zFactor,
          z: v.z,
        };
      });

      // Painter's algorithm sort for faces (back-to-front)
      const sortedFaces = PRISM_FACES.map((face, idx) => {
        const v0 = rotated[face[0]];
        const v1 = rotated[face[1]];
        const v2 = rotated[face[2]];
        const avgZ = (v0.z + v1.z + v2.z) / 3;

        // Cross product normal for directional light shading
        const ax = v1.x - v0.x;
        const ay = v1.y - v0.y;
        const az = v1.z - v0.z;
        const bx = v2.x - v0.x;
        const by = v2.y - v0.y;
        const bz = v2.z - v0.z;
        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const len = Math.hypot(nx, ny, nz) || 1;
        // Key light from top-left-front
        const lightDot = Math.max(0, (nx * -0.45 + ny * -0.6 + nz * 0.72) / len);

        return { face, idx, avgZ, lightDot };
      }).sort((a, b) => a.avgZ - b.avgZ);

      for (const item of sortedFaces) {
        const p0 = projected[item.face[0]];
        const p1 = projected[item.face[1]];
        const p2 = projected[item.face[2]];
        const isFront = item.avgZ > 0;
        const rgb = item.idx % 2 === 0 ? primaryRgb : secondaryRgb;
        const alpha = (isFront ? 0.24 : 0.1) + item.lightDot * 0.28;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();

        const faceGrad = ctx.createLinearGradient(p0.x, p0.y, p2.x, p2.y);
        faceGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.08 + item.lightDot * 0.22).toFixed(2)})`);
        faceGrad.addColorStop(0.5, `rgba(${rgb}, ${alpha.toFixed(2)})`);
        faceGrad.addColorStop(1, `rgba(10, 12, 22, 0.55)`);
        ctx.fillStyle = faceGrad;
        ctx.fill();
      }

      // 3. Crisp specular glass edges
      ctx.lineWidth = 1.65;
      for (const [a, b] of PRISM_EDGES) {
        const pa = projected[a];
        const pb = projected[b];
        const frontEdge = (pa.z + pb.z) * 0.5 > 0;
        ctx.strokeStyle = frontEdge
          ? `rgba(255, 255, 255, 0.85)`
          : `rgba(${primaryRgb}, 0.48)`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Inner refraction core diamond + orbital halo
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${secondaryRgb}, 0.45)`;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, 0.9)`;
      ctx.fill();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 12 || rect.height < 12) return;
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawScene(true);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const tick = () => {
      if (disposed) return;
      if (document.hidden || mq?.matches) {
        drawScene(true);
        return;
      }
      drawScene(false);
      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (disposed) return;
      if (!document.hidden && !mq?.matches) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      } else {
        drawScene(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    mq?.addEventListener?.('change', handleVisibility);

    if (mq?.matches) {
      drawScene(true);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      mq?.removeEventListener?.('change', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="smoothness-prism-canvas"
      data-accent={accent.id}
      aria-label="Touch-draggable 3D glass prism smoothness test"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        stateRef.current.dragging = true;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        setIsDragging(true);
      }}
      onPointerMove={(e) => {
        if (!stateRef.current.dragging) return;
        const dx = e.clientX - stateRef.current.lastX;
        const dy = e.clientY - stateRef.current.lastY;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        stateRef.current.ry += dx * 0.014;
        stateRef.current.rx = Math.max(-1.2, Math.min(1.2, stateRef.current.rx + dy * 0.012));
        stateRef.current.vy = dx * 0.008;
        stateRef.current.vx = dy * 0.006;
      }}
      onPointerUp={() => {
        stateRef.current.dragging = false;
        setIsDragging(false);
      }}
      onPointerCancel={() => {
        stateRef.current.dragging = false;
        setIsDragging(false);
      }}
      style={{ touchAction: 'none' }}
      className={`w-full h-[168px] rounded-xl border border-white/15 bg-black block select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    />
  );
}
