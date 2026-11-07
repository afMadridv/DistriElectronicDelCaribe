import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fondo} from '../components/Fondo';
import {MarcaD} from '../components/PortalUI';
import {aparecer, C, escribir, FUENTE, parpadeo, rango, useLayout} from '../theme';

/* 5–10 s · Marca con tipografía grande, luego la promesa en tres golpes */
export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();

  const marca = spring({frame: f - 4, fps, config: {damping: 11, stiffness: 120}});
  const sube = rango(f, [60, 80], [0, 1]);           // la marca se va arriba y deja la frase
  const tamTitulo = (vertical ? 128 : 150) * u;
  const lema = escribir('Portal de Formatos', f, 34, 26);

  const golpes = ['Formatos de servicio.', 'Sin papel.', 'En tiempo real.'];

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE}}>
        <div
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            transform: `translateY(${-sube * (vertical ? 520 : 300) * u}px) scale(${1 - sube * 0.42})`,
          }}
        >
          <MarcaD
            size={170 * u}
            style={{
              transform: `scale(${marca}) rotate(${(1 - marca) * -90}deg)`,
              boxShadow: `0 0 ${80 * u}px rgba(255,196,0,${0.45 * marca})`, marginBottom: 40 * u,
            }}
          />
          <div style={{textAlign: 'center', lineHeight: 0.95, letterSpacing: -tamTitulo * 0.035}}>
            <div style={{fontSize: tamTitulo, fontWeight: 900, color: C.blanco, opacity: aparecer(f, 12), transform: `translateY(${(1 - aparecer(f, 12)) * 60 * u}px)`}}>
              DistriElectronic
            </div>
            <div style={{fontSize: tamTitulo * 0.62, fontWeight: 800, color: C.amarillo, marginTop: 10 * u, opacity: aparecer(f, 20), transform: `translateY(${(1 - aparecer(f, 20)) * 60 * u}px)`}}>
              del Caribe
            </div>
          </div>
          <div style={{marginTop: 34 * u, fontSize: 44 * u, fontWeight: 600, color: 'rgba(255,255,255,.75)', minHeight: 54 * u}}>
            {lema}
            {f < 62 ? <span style={{opacity: parpadeo(f), color: C.amarillo}}>|</span> : null}
          </div>
          <div style={{height: 6 * u, width: 420 * u * aparecer(f, 40, 30), background: C.amarillo, borderRadius: 99, marginTop: 14 * u}} />
        </div>

        {/* tres golpes de texto grande */}
        <div style={{position: 'absolute', top: '50%', left: 0, right: 0, transform: `translateY(${vertical ? -40 * u : 30 * u}px)`, textAlign: 'center'}}>
          {golpes.map((g, i) => {
            const ini = 80 + i * 16;
            const s = spring({frame: f - ini, fps, config: {damping: 13, stiffness: 150}});
            const tam = (vertical ? 104 : 112) * u;
            return (
              <div
                key={g}
                style={{
                  fontSize: tam, fontWeight: 900, letterSpacing: -tam * 0.035, lineHeight: 1.08,
                  color: i === 2 ? C.amarillo : C.blanco,
                  opacity: interpolate(s, [0, 1], [0, 1]), transform: `translateX(${(1 - s) * (i % 2 ? 1 : -1) * 220 * u}px)`,
                }}
              >
                {g}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
