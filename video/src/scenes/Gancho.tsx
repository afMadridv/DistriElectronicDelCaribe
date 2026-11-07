import React from 'react';
import {AbsoluteFill, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fondo} from '../components/Fondo';
import {aparecer, C, FUENTE, rango, useLayout} from '../theme';

/* 0–5 s · Gancho: el problema en papel. Hojas que caen, una pregunta
   directa y un tachón amarillo que da paso a la marca. */
export const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const {vertical, u} = useLayout();
  const tachon = rango(f, [92, 110], [0, 1]);
  const barrido = rango(f, [128, 150], [0, 1]);   // amarillo que cubre todo al final

  return (
    <AbsoluteFill>
      <Fondo />
      {/* hojas de reporte cayendo */}
      {Array.from({length: 9}).map((_, i) => {
        const s = spring({frame: f - i * 5, fps, config: {damping: 20, stiffness: 60}});
        const x = random(`x${i}`) * (width - 360 * u);
        const y = -500 * u + s * (height * (0.2 + random(`y${i}`) * 0.6));
        const rot = (random(`r${i}`) - 0.5) * 50 * s;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 300 * u, height: 400 * u, background: '#f7f5ef', borderRadius: 6 * u, boxShadow: '0 20px 40px rgba(0,0,0,.45)', transform: `rotate(${rot}deg)`, opacity: 0.5 + 0.5 * (1 - tachon * 0.6), padding: 26 * u}}>
            <div style={{height: 14 * u, width: '70%', background: '#222', marginBottom: 22 * u, opacity: 0.8}} />
            {Array.from({length: 9}).map((__, k) => (
              <div key={k} style={{height: 2 * u, background: '#999', marginBottom: 24 * u, width: `${60 + random(`l${i}${k}`) * 40}%`}} />
            ))}
          </div>
        );
      })}

      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, padding: 70 * u}}>
        <div style={{background: 'rgba(11,11,11,.82)', padding: `${40 * u}px ${54 * u}px`, borderRadius: 30 * u, textAlign: 'center', opacity: aparecer(f, 20)}}>
          <div style={{fontSize: (vertical ? 88 : 96) * u, fontWeight: 900, color: C.blanco, letterSpacing: -3 * u, lineHeight: 1.05, position: 'relative'}}>
            ¿Todavía llenas los reportes <span style={{position: 'relative', color: C.amarillo}}>
              a mano?
              <span style={{position: 'absolute', left: -10 * u, right: -10 * u, top: '52%', height: 14 * u, background: C.amarillo, transform: `scaleX(${tachon}) rotate(-4deg)`, transformOrigin: 'left', borderRadius: 99}} />
            </span>
          </div>
          <div style={{marginTop: 24 * u, fontSize: 38 * u, color: 'rgba(255,255,255,.75)', fontWeight: 600, opacity: aparecer(f, 50)}}>
            Fotos impresas, firmas en papel, PDF armado a mano.
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: C.amarillo, clipPath: `circle(${barrido * 120}% at 50% 50%)`}} />
    </AbsoluteFill>
  );
};
