import React from 'react';
import {AbsoluteFill} from 'remotion';
import {linearTiming, springTiming, TransitionSeries} from '@remotion/transitions';
import type {TransitionPresentation} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {Cierre} from './scenes/Cierre';
import {Colaboracion} from './scenes/Colaboracion';
import {Compartir} from './scenes/Compartir';
import {Dispositivos} from './scenes/Dispositivos';
import {Formatos} from './scenes/Formatos';
import {Gancho} from './scenes/Gancho';
import {Historial} from './scenes/Historial';
import {Intro} from './scenes/Intro';
import {Llenar} from './scenes/Llenar';
import {PDF} from './scenes/PDF';
import {C} from './theme';

export const FPS = 30;

/* Guion (video/GUION.md). Duración de cada escena en frames a 30 fps.
   Las que dicen REC llevan grabación real si existe en public/grabaciones/ */
const ESCENAS = [
  {id: 'gancho', c: Gancho, dur: 150},             // 5 s  problema en papel
  {id: 'intro', c: Intro, dur: 150},               // 5 s  marca
  {id: 'formatos', c: Formatos, dur: 180},         // 6 s  los 5 formatos
  {id: 'llenar', c: Llenar, dur: 420},             // 14 s REC-01 celular + REC-02 escritorio
  {id: 'pdf', c: PDF, dur: 330},                   // 11 s REC-03 vista previa
  {id: 'compartir', c: Compartir, dur: 330},       // 11 s REC-04 WhatsApp
  {id: 'historial', c: Historial, dur: 300},       // 10 s REC-05 historial y respaldo
  {id: 'dispositivos', c: Dispositivos, dur: 300}, // 10 s avisos en PC, tablet y celular
  {id: 'colaboracion', c: Colaboracion, dur: 270}, // 9 s  edición en conjunto y llamada
  {id: 'cierre', c: Cierre, dur: 210},             // 7 s  stack y llamado a la acción
];

const TRANSICION = 20; // frames que se solapan dos escenas

/* Transición de entrada a cada escena (después de la primera) */
// cada presentación tiene props distintas: se tratan como genéricas
const PRESENTACIONES: Array<() => TransitionPresentation<any>> = [
  () => fade(),                                // gancho (amarillo) → marca
  () => slide({direction: 'from-bottom'}),
  () => wipe({direction: 'from-left'}),
  () => slide({direction: 'from-right'}),
  () => slide({direction: 'from-bottom'}),
  () => wipe({direction: 'from-top-left'}),
  () => slide({direction: 'from-right'}),
  () => fade(),
  () => fade(),
];

// las transiciones solapan escenas: se descuentan de la suma
export const DURACION_TOTAL = ESCENAS.reduce((s, e) => s + e.dur, 0) - TRANSICION * (ESCENAS.length - 1); // 2460 ≈ 82 s

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: C.fondo}}>
    <TransitionSeries>
      {ESCENAS.flatMap((e, i) => {
        const Escena = e.c;
        const items = [];
        if (i > 0) {
          items.push(
            <TransitionSeries.Transition
              key={`t-${e.id}`}
              presentation={PRESENTACIONES[i - 1]()}
              timing={i % 2 ? springTiming({config: {damping: 200}, durationInFrames: TRANSICION}) : linearTiming({durationInFrames: TRANSICION})}
            />,
          );
        }
        items.push(
          <TransitionSeries.Sequence key={e.id} durationInFrames={e.dur}>
            <Escena />
          </TransitionSeries.Sequence>,
        );
        return items;
      })}
    </TransitionSeries>
    {/* Música: agrega un archivo en public/ y descomenta:
        <Audio src={staticFile('musica.mp3')} volume={0.6} /> */}
  </AbsoluteFill>
);
