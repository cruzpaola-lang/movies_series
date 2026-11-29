import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENE_DURATION} from '../SpaceVideo';
import {fadeOpacity} from '../lib/anim';
import {Kicker, Title} from '../components/Kicker';

const LABS = [
  {icon: '🌦️', label: 'Clima y atmósfera'},
  {icon: '🧬', label: 'Biosfera y vida'},
  {icon: '⛰️', label: 'Geología activa'},
  {icon: '💧', label: 'Agua en superficie'},
];

const EarthBlock: React.FC = () => {
  const frame = useCurrentFrame();
  const size = 430;
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 600,
          height: 600,
          marginLeft: -300,
          marginTop: -300,
          borderRadius: '50%',
          border: '1px dashed rgba(255,255,255,0.16)',
          transform: `rotate(${frame * 0.6}deg)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -7,
            left: '50%',
            marginLeft: -7,
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: '#6ee7ff',
            boxShadow: '0 0 16px #6ee7ff',
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: 710,
          height: 710,
          marginLeft: -355,
          marginTop: -355,
          borderRadius: '50%',
          border: '1px dashed rgba(255,255,255,0.1)',
          transform: `rotate(${-frame * 0.4}deg)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -6,
            left: '50%',
            marginLeft: -6,
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#ffb25e',
            boxShadow: '0 0 14px #ffb25e',
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: -70,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.35), transparent 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          overflow: 'hidden',
          background:
            'radial-gradient(circle at 32% 30%, #8ee7ff 0%, #3b82f6 38%, #1e3a8a 70%, #0b1e4b 100%)',
          boxShadow: '0 0 90px rgba(59,130,246,0.5)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-25%',
            background:
              'conic-gradient(from 0deg, rgba(255,255,255,0.16), transparent 22%, transparent 55%, rgba(255,255,255,0.14) 68%, transparent 85%)',
            transform: `rotate(${frame * 0.5}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(105deg, transparent 42%, rgba(3,7,26,0.72) 78%)',
          }}
        />
      </div>
    </div>
  );
};

export const SceneEarth: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = fadeOpacity(frame, SCENE_DURATION, 10, 24);
  const earth = spring({frame: frame - 10, fps, config: {damping: 200, mass: 0.7}});
  return (
    <AbsoluteFill style={{opacity}}>
      <AbsoluteFill
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 92,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <Kicker text="Investigación desde casa" color="#8be9fd" delay={6} />
          <Title text="La Tierra como laboratorio de investigación" fontSize={64} delay={12} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 210,
            top: 360,
            transform: `scale(${0.85 + earth * 0.15})`,
          }}
        >
          <EarthBlock />
        </div>
        <div
          style={{
            position: 'absolute',
            right: 190,
            top: '54%',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {LABS.map((l, i) => {
            const s = spring({
              frame: frame - 34 - i * 8,
              fps,
              config: {damping: 17, mass: 0.7},
            });
            return (
              <div
                key={l.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  padding: '22px 30px',
                  borderRadius: 18,
                  background: 'rgba(15, 22, 48, 0.75)',
                  border: '1px solid rgba(125,211,252,0.22)',
                  transform: `translateX(${(1 - s) * 70}px)`,
                  opacity: Math.min(s, 1),
                }}
              >
                <span style={{fontSize: 34}}>{l.icon}</span>
                <span style={{fontSize: 27, fontWeight: 600, color: '#dbe7ff'}}>
                  {l.label}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
