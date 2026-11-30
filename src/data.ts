// Camera path and gallery layout reconstructed from the reference recording.
// Values are in a 1920x1080 design space. `camX` is the camera position along
// the gallery strip; `scale` is the zoom factor.

export const FPS = 60;
export const DURATION_FRAMES = 780; // 13s
export const WIDTH = 1920;
export const HEIGHT = 1080;

export type Keyframe = [time: number, value: number];

export const CAM_X: Keyframe[] = [
  [0, 420],
  [0.5, 400],
  [1, 345],
  [1.5, 130],
  [2, -12],
  [2.5, 180],
  [3, 380],
  [3.5, 680],
  [4, 979],
  [4.5, 1200],
  [5, 1412],
  [5.5, 1560],
  [6, 1707],
  [6.5, 1900],
  [7, 2100],
  [7.5, 2325],
  [8, 2600],
  [8.5, 2870],
  [9, 3146],
  [9.5, 3330],
  [10, 3515],
  [10.5, 3660],
  [11, 3804],
  [11.5, 4040],
  [12, 4289],
  [12.5, 4340],
  [13, 4350],
];

export const CAM_SCALE: Keyframe[] = [
  [0, 0.63],
  [0.5, 0.646],
  [1, 0.743],
  [1.5, 0.921],
  [2, 1],
  [13, 1],
];

export const TOP_Y: Keyframe[] = [
  [0, 347],
  [0.5, 350],
  [1, 394],
  [1.5, 484],
  [2, 527],
  [2.5, 529],
  [3, 530],
  [4, 528],
  [5, 526],
  [6, 530],
  [7.5, 562],
  [8, 545],
  [9, 544],
  [11, 539],
  [12, 535],
  [13, 535],
];

export const BOTTOM_Y: Keyframe[] = [
  [0, 722],
  [0.5, 736],
  [1, 843],
  [1.5, 969],
  [2, 1010],
  [3, 1010],
  [5, 1010],
  [6, 1010],
  [7, 1450],
  [13, 1600],
];

// A third row slides down from above and stays mostly cropped at the top edge,
// matching the cream strips visible in the later half of the reference.
export const UPPER_Y: Keyframe[] = [
  [0, -1400],
  [6, -1000],
  [7, -240],
  [8, -80],
  [13, -80],
];

// Cards tilt more at the wide opening shot and settle as the camera pushes in.
export const TILT_FACTOR: Keyframe[] = [
  [0, 1],
  [1, 0.72],
  [2, 0.24],
  [3, 0.12],
  [13, 0.08],
];

export const CARD_SPACING = 880;
// Outer size at scale 1 is CARD_W + 2*border = 697 x 420, matching the source.
export const CARD_W = 675;
export const CARD_H = 398;

export type CardDef = {
  id: string;
  worldX: number;
  row: 'top' | 'bottom' | 'upper';
  asset: string;
  tilt: number;
  kind?: 'image' | 'page' | 'mini';
};

// Top row follows the observed six-card sequence. The bottom row is a
// repeating set of the cream text cards, phone and city stills.
export const CARDS: CardDef[] = [
  { id: 'top-creator', worldX: 0, row: 'top', asset: 'creator.png', tilt: -4 },
  { id: 'top-silhouette', worldX: 880, row: 'top', asset: 'silhouette.png', tilt: 3 },
  { id: 'top-ugc', worldX: 1760, row: 'top', asset: 'ugc.png', tilt: -2 },
  { id: 'top-text', worldX: 2640, row: 'top', asset: 'text.png', tilt: 4, kind: 'page' },
  { id: 'top-phone', worldX: 3520, row: 'top', asset: 'phone.png', tilt: -3 },
  { id: 'top-city', worldX: 4400, row: 'top', asset: 'city.png', tilt: 2 },

  { id: 'bottom-text', worldX: 0, row: 'bottom', asset: 'text.png', tilt: 3, kind: 'page' },
  { id: 'bottom-phone', worldX: 880, row: 'bottom', asset: 'phone.png', tilt: -3 },
  { id: 'bottom-city', worldX: 1760, row: 'bottom', asset: 'city.png', tilt: 2 },
  { id: 'bottom-text-2', worldX: 2640, row: 'bottom', asset: 'text.png', tilt: -4, kind: 'page' },
  { id: 'bottom-phone-2', worldX: 3520, row: 'bottom', asset: 'phone.png', tilt: 3 },
  { id: 'bottom-city-2', worldX: 4400, row: 'bottom', asset: 'city.png', tilt: -2 },

  { id: 'upper-0', worldX: 0, row: 'upper', asset: '', tilt: -1, kind: 'mini' },
  { id: 'upper-1', worldX: 880, row: 'upper', asset: '', tilt: 1, kind: 'mini' },
  { id: 'upper-2', worldX: 1760, row: 'upper', asset: '', tilt: -1, kind: 'mini' },
  { id: 'upper-3', worldX: 2640, row: 'upper', asset: '', tilt: 1, kind: 'mini' },
  { id: 'upper-4', worldX: 3520, row: 'upper', asset: '', tilt: -1, kind: 'mini' },
  { id: 'upper-5', worldX: 4400, row: 'upper', asset: '', tilt: 1, kind: 'mini' },
  { id: 'upper-6', worldX: 5280, row: 'upper', asset: '', tilt: -1, kind: 'mini' },
];
