import {AbsoluteFill, random, useCurrentFrame} from 'remotion';

const STAR_COUNT = 150;

export const Starfield: React.FC = () => {
  const frame = useCurrentFrame();
  const stars = new Array(STAR_COUNT).fill(0).map((_, i) => {
    const x = random(`x-${i}`) * 100;
    const y = random(`y-${i}`) * 100;
    const size = random(`s-${i}`) * 2.2 + 0.6;
    const phase = random(`p-${i}`) * Math.PI * 2;
    const speed = random(`sp-${i}`) * 0.9 + 0.3;
    const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(phase + frame * 0.08 * speed));
    const glow = size > 2;
    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: `${x}%`,
          top: `${y}%`,
          width: size,
          height: size,
          borderRadius: 999,
          background: '#e6edff',
          opacity: twinkle * 0.9,
          boxShadow: glow ? '0 0 10px rgba(200,220,255,0.8)' : undefined,
        }}
      />
    );
  });
  return <AbsoluteFill>{stars}</AbsoluteFill>;
};
