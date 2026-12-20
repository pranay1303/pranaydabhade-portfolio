import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { MapPin } from 'lucide-react';
import profilepic from '../images/self_photo.jpeg';

export function Hero3DStage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 26 });
  const sy = useSpring(my, { stiffness: 180, damping: 26 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative flex items-center justify-center lg:justify-end select-none"
      style={{ perspective: 1400 }}
    >
      <motion.div
        style={hovered ? { rotateX, rotateY } : { transform: 'none' }}
        className="relative w-full max-w-[340px] sm:max-w-[365px] transition-transform duration-200"
      >
        {/* Subtle offset architectural backplate */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl pointer-events-none translate-x-2.5 translate-y-2.5"
          style={{
            border: '1px solid var(--line-strong)',
            backgroundColor: 'var(--bg-subtle)',
          }}
        />

        {/* Main crisp gallery portrait card — sized to fit 100% above the fold */}
        <div className="relative rounded-2xl overflow-hidden paper-card accent-top-bar">
          {/* Framed portrait with subtle mat padding */}
          <div className="p-2 pb-0">
            <div
              className="relative h-[240px] sm:h-[260px] w-full rounded-xl overflow-hidden border"
              style={{ borderColor: 'var(--line)' }}
            >
              <img
                src={profilepic}
                alt="Pranay Dabhade — Full Stack Software Developer & AI Engineer"
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle vignette at bottom of photo for clean visual integration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                style={{
                  background:
                    'linear-gradient(to top, rgba(13,13,14,0.38) 0%, transparent 100%)',
                }}
              />
              {/* Minimal availability pill tucked cleanly at top-right */}
              <div
                className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono-label font-medium backdrop-blur-md"
                style={{
                  backgroundColor: 'rgba(13, 13, 14, 0.72)',
                  color: '#4ADE80',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                Available
              </div>
            </div>
          </div>

          {/* Identity + Location */}
          <div className="px-4 pt-3.5 pb-3 flex items-center justify-between gap-2">
            <div>
              <div
                className="font-editorial font-semibold text-base leading-tight"
                style={{ color: 'var(--ink)' }}
              >
                Pranay Dabhade
              </div>
              <div
                className="flex items-center gap-1 text-xs mt-0.5"
                style={{ color: 'var(--ink-muted)' }}
              >
                <MapPin size={11} />
                <span>Navi Mumbai, India</span>
              </div>
            </div>
            <span
              className="text-[11px] font-mono-label px-2 py-0.5 rounded-md"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              B.Tech AI &amp; DS
            </span>
          </div>

          {/* Integrated 2-column executive stats strip (never overlaps the photo) */}
          <div
            className="grid grid-cols-2 border-t divide-x"
            style={{
              borderColor: 'var(--line)',
              backgroundColor: 'var(--bg-subtle)',
            }}
          >
            <div className="px-4 py-2.5">
              <div
                className="font-editorial text-lg font-semibold leading-none"
                style={{ color: 'var(--accent)' }}
              >
                9.03 CGPA
              </div>
              <div className="text-[11px] mt-1" style={{ color: 'var(--ink-muted)' }}>
                VIIT Pune
              </div>
            </div>
            <div className="px-4 py-2.5" style={{ borderColor: 'var(--line)' }}>
              <div
                className="font-editorial text-lg font-semibold leading-none"
                style={{ color: 'var(--ink)' }}
              >
                20+ Projects
              </div>
              <div className="text-[11px] mt-1" style={{ color: 'var(--ink-muted)' }}>
                Web · AI · Analytics
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
