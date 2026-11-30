import React from 'react';
import { Composition } from 'remotion';
import { SixCardsGallery } from './Gallery';
import {
  DURATION_FRAMES,
  FPS,
  HEIGHT,
  WIDTH,
} from './data';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SixCardsGallery"
      component={SixCardsGallery}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
