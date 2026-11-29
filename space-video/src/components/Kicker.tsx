import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from '../fonts';

export const Kicker: React.FC<{
  text: string;
  color?: string;
  delay?: number;
}> = ({text, color = '#6ee7ff', delay = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - delay, fps, config: {damping: 200}});
  return (
    <div
      style={{
        opacity: s,
        letterSpacing: 8,
        fontSize: 25,
        fontWeight: 600,
        color,
        textTransform: 'uppercase',
        marginBottom: 24,
      }}
    >
      {text}
    </div>
  );
};

export const Title: React.FC<{
  text: string;
  fontSize?: number;
  delay?: number;
  color?: string;
}> = ({text, fontSize = 86, delay = 8, color = '#f5f7ff'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');
  return (
    <h1
      style={{
        margin: 0,
        fontSize,
        fontWeight: 700,
        lineHeight: 1.14,
        fontFamily: FONT.heading,
        color,
        letterSpacing: '-0.5px',
      }}
    >
      {words.map((w, i) => {
        const s = spring({
          frame: frame - delay - i * 2.5,
          fps,
          config: {damping: 200, mass: 0.6},
        });
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.28em',
              transform: `translateY(${(1 - s) * 46}px)`,
              opacity: Math.min(s, 1),
            }}
          >
            {w}
          </span>
        );
      })}
    </h1>
  );
};
