import React from 'react';
import {Composition} from 'remotion';
import {DURACION_TOTAL, FPS, Video} from './Video';

/* Las dos salidas comparten escenas: cada escena se reacomoda según
   el formato (vertical = celular/redes, horizontal = 16:9). */
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Reel"
      component={Video}
      durationInFrames={DURACION_TOTAL}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="Horizontal"
      component={Video}
      durationInFrames={DURACION_TOTAL}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
