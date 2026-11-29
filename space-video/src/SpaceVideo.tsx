import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './fonts';
import {Nebula} from './components/Nebula';
import {Starfield} from './components/Starfield';
import {SceneIntro} from './scenes/SceneIntro';
import {SceneProblem} from './scenes/SceneProblem';
import {SceneEarth} from './scenes/SceneEarth';
import {ScenePlatform} from './scenes/ScenePlatform';
import {SceneVision} from './scenes/SceneVision';

export const SCENE_DURATION = 180;

export const SpaceVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const outro = interpolate(frame, [874, 898], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #04050d 0%, #070a18 55%, #0a0d22 100%)',
        fontFamily: FONT.body,
      }}
    >
      <Nebula />
      <Starfield />
      <Sequence from={0} durationInFrames={SCENE_DURATION}>
        <SceneIntro />
      </Sequence>
      <Sequence from={SCENE_DURATION} durationInFrames={SCENE_DURATION}>
        <SceneProblem />
      </Sequence>
      <Sequence from={SCENE_DURATION * 2} durationInFrames={SCENE_DURATION}>
        <SceneEarth />
      </Sequence>
      <Sequence from={SCENE_DURATION * 3} durationInFrames={SCENE_DURATION}>
        <ScenePlatform />
      </Sequence>
      <Sequence from={SCENE_DURATION * 4} durationInFrames={SCENE_DURATION}>
        <SceneVision />
      </Sequence>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 52%, rgba(2,4,12,0.6) 100%)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill style={{background: '#02030a', opacity: outro}} />
    </AbsoluteFill>
  );
};
