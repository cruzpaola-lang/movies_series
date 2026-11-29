import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENE_DURATION} from '../SpaceVideo';
import {CLAMP, fadeOpacity} from '../lib/anim';
import {Kicker, Title} from '../components/Kicker';
import {PROJECT_NAME, PROJECT_TAGLINE} from '../config';

export const SceneVision: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = fadeOpacity(frame, SCENE_DURATION, 10, 26);
  const zoom = 1 + frame * 0.00035;
  const line = interpolate(frame, [52, 92], [0, 280], CLAMP);
  const brand = spring({frame: frame - 66, fps, config: {damping: 200}});
  const motto = spring({frame: frame - 84, fps, config: {damping: 200}});
  return (
    <AbsoluteFill style={{opacity}}>
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            transform: `scale(${zoom})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 160px',
          }}
        >
          <Kicker text="El resultado y la visión" delay={4} />
          <Title
            text="Elegir el próximo hogar de la humanidad con datos, no con suerte."
            fontSize={74}
            delay={10}
          />
          <div
            style={{
              marginTop: 44,
              width: line,
              height: 2,
              borderRadius: 2,
              background: 'linear-gradient(90deg, #6ee7ff, #a78bfa)',
            }}
          />
          <div
            style={{
              marginTop: 46,
              display: 'flex',
              alignItems: 'center',
              gap: 26,
              opacity: brand,
            }}
          >
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: 22,
                background: 'linear-gradient(135deg, #6ee7ff, #a78bfa)',
                display: 'grid',
                placeItems: 'center',
                fontSize: 36,
                fontWeight: 800,
                color: '#06101f',
                fontFamily: '"Space Grotesk", sans-serif',
              }}
            >
              Ó
            </div>
            <div style={{textAlign: 'left'}}>
              <div
                style={{
                  fontSize: 46,
                  fontWeight: 800,
                  letterSpacing: 12,
                  color: '#f5f7ff',
                  fontFamily: '"Space Grotesk", sans-serif',
                }}
              >
                {PROJECT_NAME}
              </div>
              <div style={{fontSize: 24, color: '#9aa3c7', marginTop: 4}}>
                {PROJECT_TAGLINE}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 34,
              fontSize: 21,
              letterSpacing: 5,
              fontWeight: 600,
              color: '#6ee7ff',
              textTransform: 'uppercase',
              opacity: motto,
            }}
          >
            Analiza · Compara · Decide
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
