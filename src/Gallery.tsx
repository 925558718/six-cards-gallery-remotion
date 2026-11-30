import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BOTTOM_Y,
  CAM_SCALE,
  CAM_X,
  CARDS,
  CARD_H,
  CARD_W,
  DURATION_FRAMES,
  FPS,
  HEIGHT,
  Keyframe,
  TILT_FACTOR,
  TOP_Y,
  UPPER_Y,
  WIDTH,
} from './data';

const kf = (keys: Keyframe[], t: number) =>
  interpolate(
    t,
    keys.map((k) => k[0]),
    keys.map((k) => k[1]),
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: (x) => x,
    },
  );

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")";

export const SixCardsGallery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const camX = kf(CAM_X, t);
  const scale = kf(CAM_SCALE, t);
  const topY = kf(TOP_Y, t);
  const bottomY = kf(BOTTOM_Y, t);
  const upperY = kf(UPPER_Y, t);
  const tiltFactor = kf(TILT_FACTOR, t);

  // A barely perceptible handheld drift keeps the gallery from feeling static.
  const driftX = Math.sin(t * 1.7) * 2.2 + Math.sin(t * 3.9) * 0.8;
  const driftY = Math.cos(t * 1.3) * 1.6;

  const cardW = CARD_W * scale;
  const cardH = CARD_H * scale;
  const border = 11 * scale;

  return (
    <AbsoluteFill style={{ backgroundColor: '#191919', fontFamily: 'Arial, sans-serif' }}>
      <Audio src={staticFile('audio/reference.m4a')} />

      {/* Studio wall: soft centre lift + vignette + film grain */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(1200px 700px at 50% 46%, #232322 0%, #1b1b1a 55%, #141414 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: grain,
          opacity: 0.05,
          mixBlendMode: 'screen',
        }}
      />

      {CARDS.map((card, i) => {
        const x = WIDTH / 2 + (card.worldX - camX) * scale + driftX;
        if (x < -cardW - 200 || x > WIDTH + cardW + 200) return null;
        const y =
          (card.row === 'top'
            ? topY
            : card.row === 'bottom'
              ? bottomY
              : upperY) + driftY;
        const rotate = card.tilt * tiltFactor + Math.sin(t * 2.1 + i) * 0.18;
        const isPage = card.kind === 'page';
        const isMini = card.kind === 'mini';

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: cardW,
              height: cardH,
              transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
              background: isPage || isMini ? '#f2efe6' : '#080808',
              border: `${border}px solid #f4f2ea`,
              boxShadow:
                '0 22px 55px rgba(0,0,0,0.62), 0 2px 8px rgba(0,0,0,0.55)',
              overflow: 'hidden',
              boxSizing: 'border-box',
            }}
          >
            {isMini ? (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  padding: `${34 * scale}px ${40 * scale}px`,
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    height: 10 * scale,
                    width: '38%',
                    background: '#ff6a00',
                    marginBottom: 30 * scale,
                  }}
                />
                {[92, 74, 86, 68, 80, 54].map((w, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: 8 * scale,
                      width: `${w}%`,
                      background: '#33312d',
                      opacity: 0.72,
                      marginBottom: 20 * scale,
                    }}
                  />
                ))}
              </div>
            ) : (
              <img
                src={staticFile(`assets/${card.asset}`)}
                alt=""
                draggable={false}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: isPage
                    ? 'contrast(1.03)'
                    : 'contrast(1.06) saturate(1.04)',
                }}
              />
            )}
            {/* faint sheen across the glossy print */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 38%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        );
      })}

      {/* Dark bottom edge, matching the reference's letterbox-free falloff */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0) 82%, rgba(0,0,0,0.32) 100%)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

export const compositionDuration = DURATION_FRAMES;
export const compositionFps = FPS;
export const compositionWidth = WIDTH;
export const compositionHeight = HEIGHT;
