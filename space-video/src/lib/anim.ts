import {interpolate} from 'remotion';

export const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

export const fadeOpacity = (
  frame: number,
  duration: number,
  inD = 12,
  outD = 20,
) =>
  Math.min(
    interpolate(frame, [0, inD], [0, 1], CLAMP),
    interpolate(frame, [duration - outD, duration], [1, 0], CLAMP),
  );
