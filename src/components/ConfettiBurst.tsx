import { motion } from 'motion/react';

interface ConfettiBurstProps {
  active: boolean;
  seed?: number;
}

const PARTICLES = [
  { x: -140, y: -90, color: '#F59E0B', rot: 45, shape: 'star' },
  { x: -90, y: -120, color: '#10B981', rot: -30, shape: 'circle' },
  { x: -35, y: -135, color: '#0D9488', rot: 70, shape: 'rect' },
  { x: 30, y: -130, color: '#F43F5E', rot: -55, shape: 'star' },
  { x: 95, y: -115, color: '#F59E0B', rot: 35, shape: 'circle' },
  { x: 140, y: -85, color: '#0EA5E9', rot: -40, shape: 'rect' },
  { x: -120, y: -35, color: '#F43F5E', rot: 80, shape: 'circle' },
  { x: 125, y: -40, color: '#10B981', rot: -75, shape: 'star' },
  { x: -60, y: -70, color: '#FBBF24', rot: 20, shape: 'rect' },
  { x: 65, y: -75, color: '#14B8A6', rot: -25, shape: 'circle' },
];

export function ConfettiBurst({ active, seed = 0 }: ConfettiBurstProps) {
  if (!active) return null;

  return (
    <div
      key={seed}
      className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p, idx) => (
        <motion.div
          key={idx}
          initial={{ x: 0, y: 20, scale: 0.2, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x * 1.4,
            y: p.y * 1.2 + 40,
            scale: [0.4, 1.25, 0.8],
            opacity: [1, 1, 0],
            rotate: p.rot * 2,
          }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute"
        >
          {p.shape === 'circle' ? (
            <span
              className="block h-3.5 w-3.5 rounded-full"
              style={{ backgroundColor: p.color }}
            />
          ) : p.shape === 'rect' ? (
            <span
              className="block h-3 w-4 rounded-sm"
              style={{ backgroundColor: p.color }}
            />
          ) : (
            <svg width="18" height="18" viewBox="0 0 20 20">
              <polygon
                points="10,1 12.6,6.8 19,7.4 14.2,11.6 15.6,18 10,14.6 4.4,18 5.8,11.6 1,7.4 7.4,6.8"
                fill={p.color}
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
