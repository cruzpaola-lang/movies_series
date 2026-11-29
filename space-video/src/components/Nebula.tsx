import {AbsoluteFill, useCurrentFrame} from 'remotion';

export const Nebula: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{filter: 'blur(90px)', opacity: 0.5}}>
      <div
        style={{
          position: 'absolute',
          width: 950,
          height: 950,
          left: '-16%',
          top: '-22%',
          background:
            'radial-gradient(circle, rgba(59,89,255,0.34), transparent 70%)',
          transform: `translate(${frame * 0.06}px, ${frame * 0.03}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1050,
          height: 1050,
          right: '-20%',
          bottom: '-28%',
          background:
            'radial-gradient(circle, rgba(167,139,250,0.3), transparent 70%)',
          transform: `translate(${-frame * 0.04}px, ${-frame * 0.02}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          right: '4%',
          top: '-30%',
          background:
            'radial-gradient(circle, rgba(34,211,238,0.2), transparent 70%)',
          transform: `translate(${-frame * 0.05}px, ${frame * 0.03}px)`,
        }}
      />
    </AbsoluteFill>
  );
};
