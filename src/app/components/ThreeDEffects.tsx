import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// ─── CRISP LIGHTWEIGHT 3D ARCHITECTURAL CANVAS BACKGROUND ────────────────────
type Vec3 = [number, number, number];

function buildWireframeSphere(latLines: number, lonLines: number): { rings: Vec3[][] } {
  const rings: Vec3[][] = [];
  const segs = 36;
  for (let i = 1; i < latLines; i++) {
    const phi = (i / latLines) * Math.PI - Math.PI / 2;
    const r = Math.cos(phi);
    const y = Math.sin(phi);
    const ring: Vec3[] = [];
    for (let j = 0; j <= segs; j++) {
      const theta = (j / segs) * Math.PI * 2;
      ring.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
    }
    rings.push(ring);
  }
  for (let i = 0; i < lonLines; i++) {
    const theta = (i / lonLines) * Math.PI;
    const ring: Vec3[] = [];
    for (let j = 0; j <= segs; j++) {
      const phi = (j / segs) * Math.PI * 2;
      ring.push([
        Math.cos(phi) * Math.cos(theta),
        Math.sin(phi),
        Math.cos(phi) * Math.sin(theta),
      ]);
    }
    rings.push(ring);
  }
  return { rings };
}

function buildIcosahedron(): { vertices: Vec3[]; edges: [number, number][] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  const vertices: Vec3[] = raw.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  });
  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i][0] - vertices[j][0],
        vertices[i][1] - vertices[j][1],
        vertices[i][2] - vertices[j][2]
      );
      if (d < 1.15) edges.push([i, j]);
    }
  }
  return { vertices, edges };
}

function rotate3D([x, y, z]: Vec3, rx: number, ry: number): Vec3 {
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;
  return [x2, y1, z2];
}

export function Architectural3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sphere = buildWireframeSphere(6, 6);
    const ico = buildIcosahedron();
    const mouse = { tx: 0, ty: 0, sx: 0, sy: 0 };

    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / width - 0.5) * 2;
      mouse.ty = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    let angle = 0;

    const draw = () => {
      if (document.visibilityState === 'hidden') {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      if (!prefersReduced) angle += 0.0026;
      mouse.sx += (mouse.tx - mouse.sx) * 0.04;
      mouse.sy += (mouse.ty - mouse.sy) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const fov = 520;

      const globeRadius = Math.min(width, height) * 0.34;
      const gx = width * 0.78 + mouse.sx * 18;
      const gy = height * 0.34 + mouse.sy * 14;
      const gRx = 0.32 + mouse.sy * 0.18;
      const gRy = angle + mouse.sx * 0.25;

      ctx.lineWidth = 0.85;
      ctx.strokeStyle = dark
        ? 'rgba(224, 177, 94, 0.095)'
        : 'rgba(29, 78, 216, 0.085)';

      for (const ring of sphere.rings) {
        ctx.beginPath();
        for (let i = 0; i < ring.length; i++) {
          const [rx, ry, rz] = rotate3D(ring[i], gRx, gRy);
          const scale = fov / (fov + rz * globeRadius + 240);
          const px = gx + rx * globeRadius * scale;
          const py = gy + ry * globeRadius * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      const icoRadius = Math.min(width, height) * 0.16;
      const ix = width * 0.12 - mouse.sx * 14;
      const iy = height * 0.76 - mouse.sy * 12;
      const iRx = -angle * 0.9 + mouse.sy * 0.22;
      const iRy = angle * 1.15 - mouse.sx * 0.22;

      const projectedIco = ico.vertices.map((v) => {
        const [rx, ry, rz] = rotate3D(v, iRx, iRy);
        const scale = fov / (fov + rz * icoRadius + 200);
        return {
          x: ix + rx * icoRadius * scale,
          y: iy + ry * icoRadius * scale,
          z: rz,
        };
      });

      ctx.lineWidth = 0.95;
      for (const [a, b] of ico.edges) {
        const p1 = projectedIco[a];
        const p2 = projectedIco[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.04, ((depth + 1.3) / 2.3) * (dark ? 0.16 : 0.13));
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = dark
          ? `rgba(243, 242, 238, ${alpha.toFixed(3)})`
          : `rgba(17, 17, 16, ${alpha.toFixed(3)})`;
        ctx.stroke();
      }

      for (const pt of projectedIco) {
        const alpha = Math.max(0.08, ((pt.z + 1.3) / 2.3) * (dark ? 0.34 : 0.26));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(224, 177, 94, ${alpha.toFixed(3)})`
          : `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}

// ─── CRISP TACTILE 3D TILT CARD (ZERO TEXT BLUR) ─────────────────────────────
interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  maxTilt?: number;
  onClick?: () => void;
}

export function Tilt3DCard({
  children,
  className = '',
  style,
  maxTilt = 4.5,
  onClick,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const sheenX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1400 }} className="h-full">
      <motion.div
        ref={ref}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          hovered
            ? {
              ...style,
              rotateX,
              rotateY,
              y: -3,
            }
            : {
              ...style,
              transform: 'none',
            }
        }
        className={`relative h-full transition-transform duration-200 ${className}`}
      >
        {/* Subtle studio light sheen on hover */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20 transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          <motion.div
            className="absolute w-64 h-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
            style={{
              left: sheenX,
              top: sheenY,
              background: 'radial-gradient(circle, var(--glare) 0%, transparent 70%)',
            }}
          />
        </motion.div>

        {/* Keep inner content flat (no translateZ) so text stays 100% razor-sharp */}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

// ─── CLEAN INSTRUMENT THEME TOGGLE ───────────────────────────────────────────
export function ThemeToggle3D() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to Light Mode (T)' : 'Switch to Dark Mode (T)'}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-label font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        border: '1px solid var(--line)',
        color: 'var(--ink)',
      }}
    >
      {isDark ? (
        <Sun size={14} style={{ color: 'var(--accent)' }} />
      ) : (
        <Moon size={14} style={{ color: 'var(--accent)' }} />
      )}
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
