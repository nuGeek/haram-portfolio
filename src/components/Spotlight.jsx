import { useMouseSpotlight } from '../utils/hooks';

export default function Spotlight() {
  const { x, y } = useMouseSpotlight();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, var(--color-accent-spotlight), transparent 40%)`,
      }}
    />
  );
}
