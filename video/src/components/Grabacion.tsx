import React from 'react';
import {getStaticFiles, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

/* Hueco para una GRABACIÓN REAL de la interfaz.
   - Si existe public/grabaciones/<archivo>, se reproduce (sin sonido),
     recortada para llenar la pantalla del dispositivo.
   - Si todavía no se ha grabado, se muestra `children`: la maqueta
     animada. Así el video siempre se puede renderizar.
   Ver video/GUION.md → «Guía de grabación» para nombres y medidas. */

export const hayGrabacion = (archivo: string) =>
  getStaticFiles().some((f) => f.name === `grabaciones/${archivo}`);

type Encuadre = {
  /* frames de la escena donde cambia el encuadre */
  en: number[];
  /* zoom (1 = completo) y punto de interés en % del video (0–100) */
  zoom: number[];
  x: number[];
  y: number[];
};

export const Grabacion: React.FC<{
  archivo: string;
  ancho: number;            // tamaño de la pantalla interna del dispositivo
  alto: number;
  desdeSeg?: number;        // segundo del clip donde empieza
  velocidad?: number;       // 1 = normal; 1.5 acelera esperas
  empiezaEn?: number;       // frame de la escena donde arranca el clip
  encuadre?: Encuadre;      // zoom y paneo «Ken Burns» sobre la grabación
  children: React.ReactNode;
}> = ({archivo, ancho, alto, desdeSeg = 0, velocidad = 1, empiezaEn = 0, encuadre, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!hayGrabacion(archivo)) return <>{children}</>;

  const op = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const zoom = encuadre ? interpolate(f, encuadre.en, encuadre.zoom, op) : 1;
  const x = encuadre ? interpolate(f, encuadre.en, encuadre.x, op) : 50;
  const y = encuadre ? interpolate(f, encuadre.en, encuadre.y, op) : 50;

  return (
    <div style={{width: ancho, height: alto, overflow: 'hidden', position: 'relative', background: '#000'}}>
      <Sequence from={empiezaEn} layout="none">
        <OffthreadVideo
          src={staticFile(`grabaciones/${archivo}`)}
          muted
          trimBefore={Math.round(desdeSeg * fps)}
          playbackRate={velocidad}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transform: `scale(${zoom})`, transformOrigin: `${x}% ${y}%`,
          }}
        />
      </Sequence>
    </div>
  );
};
