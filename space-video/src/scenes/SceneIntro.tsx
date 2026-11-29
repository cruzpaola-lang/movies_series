import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {SCENE_DURATION} from '../SpaceVideo';
import {CLAMP, fadeOpacity} from '../lib/anim';
import {Kicker, Title} from '../components/Kicker';

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = fadeOpacity(frame, SCENE_DURATION, 10, 24);
  const planet = spring({frame: frame - 6, fps, config: {damping: 220, mass: 0.8}});
  const shoot = interpolate(frame, [95, 140], [0, 1], CLAMP);
  const shootOpacity = Math.sin(Math.PI * shoot);
  const sx = interpolate(shoot, [0, 1], [-15, 115]);
  const sy = interpolate(shoot, [0, 1], [6, 36]);
  const sub = spring({frame: frame - 52, fps, config: {damping: 200}});
  return (
    <AbsoluteFill style={{opacity}}>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -1330 + (1 - planet) * 160,
          marginLeft: -950,
          width: 1900,
          height: 1900,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 50% 16%, #3d2c74 0%, #251c50 34%, #130f2e 62%, #0a0718 100%)',
          boxShadow:
            '0 -50px 170px rgba(139,92,246,0.4), inset 0 70px 130px rgba(110,231,255,0.12)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${sx}%`,
          top: `${sy}%`,
          width: 230,
          height: 2,
          borderRadius: 2,
          background: 'linear-gradient(90deg, rgba(255,255,255,0), #ffffff)',
          opacity: shootOpacity,
          transform: 'rotate(-7deg)',
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 140px',
        }}
      >
        <Kicker text="Presentación del proyecto" delay={4} />
        <Title text="El futuro de la exploración espacial" fontSize={92} delay={14} />
        <div
          style={{
            opacity: sub,
            marginTop: 30,
            fontSize: 30,
            color: '#9aa3c7',
            maxWidth: 940,
            lineHeight: 1.4,
          }}
        >
          Un viaje hacia nuevos mundos comienza con una pregunta: ¿dónde?
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
