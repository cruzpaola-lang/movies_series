import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENE_DURATION} from '../SpaceVideo';
import {CLAMP, fadeOpacity} from '../lib/anim';
import {Kicker, Title} from '../components/Kicker';
import {PROJECT_NAME} from '../config';

const WORLDS = [
  {
    name: 'MARTE',
    color: '#ff8a5c',
    score: 87,
    best: true,
    stats: [
      ['Temperatura', '−63 °C'],
      ['Radiación', '0.7 mSv/d'],
      ['Gravedad', '0.38 g'],
      ['Agua', 'Polar'],
    ],
  },
  {
    name: 'LUNA',
    color: '#c9cdd8',
    score: 74,
    best: false,
    stats: [
      ['Temperatura', '−53 °C'],
      ['Radiación', '1.4 mSv/d'],
      ['Gravedad', '0.16 g'],
      ['Agua', 'Escasa'],
    ],
  },
  {
    name: 'EUROPA',
    color: '#7dd3fc',
    score: 68,
    best: false,
    stats: [
      ['Temperatura', '−160 °C'],
      ['Radiación', '5.4 Sv/d'],
      ['Gravedad', '0.13 g'],
      ['Agua', 'Océano'],
    ],
  },
];

const WorldCard: React.FC<{world: (typeof WORLDS)[number]; index: number}> = ({
  world,
  index,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({
    frame: frame - 30 - index * 9,
    fps,
    config: {damping: 18, mass: 0.7},
  });
  const bar = interpolate(
    frame,
    [50 + index * 8, 100 + index * 8],
    [0, world.score],
    CLAMP,
  );
  const badge = spring({frame: frame - 112 - index * 6, fps, config: {damping: 12}});
  return (
    <div
      style={{
        flex: 1,
        padding: '28px 28px 24px',
        borderRadius: 18,
        background:
          world.best && frame > 100
            ? 'rgba(38, 28, 18, 0.92)'
            : 'rgba(13, 17, 34, 0.92)',
        border: `1px solid ${world.best && frame > 100 ? 'rgba(255,138,92,0.5)' : 'rgba(255,255,255,0.09)'}`,
        transform: `translateY(${(1 - s) * 70}px)`,
        opacity: Math.min(s, 1),
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <span
          style={{
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 3,
            color: world.color,
            fontFamily: '"Space Grotesk", sans-serif',
          }}
        >
          {world.name}
        </span>
        {world.best ? (
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1,
              background: world.color,
              color: '#140b06',
              transform: `scale(${badge})`,
            }}
          >
            ÓPTIMA
          </span>
        ) : null}
      </div>
      <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10}}>
        {world.stats.map(([label, value]) => (
          <div
            key={label}
            style={{display: 'flex', justifyContent: 'space-between', fontSize: 19}}
          >
            <span style={{color: '#8b93b5'}}>{label}</span>
            <span style={{color: '#e6ebff', fontWeight: 600}}>{value}</span>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 20,
          paddingTop: 18,
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontSize: 15, letterSpacing: 3, color: '#8b93b5'}}>
            IDONEIDAD
          </span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: world.color,
              fontFamily: '"Space Grotesk", sans-serif',
            }}
          >
            {Math.round(bar)}
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            height: 10,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${bar}%`,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${world.color}55, ${world.color})`,
              boxShadow: `0 0 12px ${world.color}66`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const ScenePlatform: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = fadeOpacity(frame, SCENE_DURATION, 10, 24);
  return (
    <AbsoluteFill style={{opacity}}>
      <AbsoluteFill
        style={{
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 84,
        }}
      >
        <div style={{textAlign: 'center'}}>
          <Kicker text="La solución" color="#a78bfa" delay={6} />
          <Title text="Una plataforma que analiza y compara ubicaciones" fontSize={62} delay={12} />
        </div>
        <div
          style={{
            width: 1330,
            marginTop: 50,
            borderRadius: 18,
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(8, 11, 26, 0.9)',
            boxShadow: '0 30px 90px rgba(0,0,0,0.55)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <div style={{position: 'absolute', left: 18, display: 'flex', gap: 8}}>
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <div
                  key={c}
                  style={{width: 12, height: 12, borderRadius: '50%', background: c}}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: 'Consolas, monospace',
                fontSize: 16,
                color: '#8b93b5',
              }}
            >
              {PROJECT_NAME.toLowerCase()} · analizador de mundos
            </span>
          </div>
          <div style={{display: 'flex', gap: 20, padding: 24}}>
            {WORLDS.map((w, i) => (
              <WorldCard key={w.name} world={w} index={i} />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
