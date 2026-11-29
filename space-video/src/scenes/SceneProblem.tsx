import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENE_DURATION} from '../SpaceVideo';
import {fadeOpacity} from '../lib/anim';
import {Kicker, Title} from '../components/Kicker';

const PROBLEMS = [
  {icon: '☢️', title: 'Radiación letal', desc: 'Sin escudo magnético que nos proteja'},
  {icon: '🌑', title: 'Atmósfera inexistente', desc: 'Presión casi nula para respirar'},
  {icon: '🌡️', title: '−63 °C de promedio', desc: 'Climas extremos, noches heladas'},
  {icon: '🧲', title: 'Gravedad hostil', desc: 'Un 38% de la terrestre'},
];

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = fadeOpacity(frame, SCENE_DURATION, 10, 24);
  return (
    <AbsoluteFill style={{opacity}}>
      <div
        style={{
          position: 'absolute',
          left: -520,
          bottom: -760,
          width: 1500,
          height: 1500,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 62% 30%, #6b2016, #3a120c 55%, #180806 82%)',
          boxShadow: '0 0 220px rgba(229,35,27,0.28)',
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(1300px 900px at 72% 30%, rgba(229,35,27,0.12), transparent 70%)',
        }}
      />
      <AbsoluteFill
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 96,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <Kicker text="El reto" color="#ff9d8a" delay={6} />
          <Title text="El problema de vivir en otros mundos" fontSize={68} delay={12} />
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 26,
            width: 1260,
            marginTop: 64,
          }}
        >
          {PROBLEMS.map((p, i) => {
            const s = spring({
              frame: frame - 32 - i * 7,
              fps,
              config: {damping: 18, mass: 0.7},
            });
            return (
              <div
                key={p.title}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  padding: '30px 34px',
                  borderRadius: 22,
                  background: 'rgba(22, 16, 24, 0.72)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  transform: `translateY(${(1 - s) * 60}px)`,
                  opacity: Math.min(s, 1),
                }}
              >
                <div style={{fontSize: 46}}>{p.icon}</div>
                <div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: '#ffd9cf',
                      fontFamily: '"Space Grotesk", sans-serif',
                    }}
                  >
                    {p.title}
                  </div>
                  <div style={{fontSize: 23, color: '#c9a88a', marginTop: 6}}>
                    {p.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
