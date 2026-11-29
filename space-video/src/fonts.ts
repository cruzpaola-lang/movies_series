import {loadFont as loadSpaceGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';

const spaceGrotesk = loadSpaceGrotesk('normal', {weights: ['500', '700']});
const inter = loadInter('normal', {weights: ['400', '500', '600', '700']});

export const FONT = {
  heading: `"${spaceGrotesk.fontFamily}", "Segoe UI", sans-serif`,
  body: `"${inter.fontFamily}", "Segoe UI", sans-serif`,
};
