import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fondo} from '../components/Fondo';
import {MarcaD} from '../components/PortalUI';
import {aparecer, C, desaparecer, FUENTE, useLayout} from '../theme';

/* Tecnologías reales del proyecto */
const STACK = ['JavaScript', 'Supabase', 'PostgreSQL + RLS', 'Realtime', 'Edge Functions', 'Web Push', 'WebRTC', 'pdf-lib', 'PWA', 'Vercel'];

/* 75–78 s · Stack, autor y llamado a la acción */
export const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const {vertical, u} = useLayout();
  const marca = spring({frame: f - 70, fps, config: {damping: 12}});
  const salida = desaparecer(f, durationInFrames, 20);

  return (
    <AbsoluteFill style={{opacity: salida}}>
      <Fondo />
      <AbsoluteFill style={{fontFamily: FUENTE, alignItems: 'center', justifyContent: 'center', padding: 80 * u, gap: 60 * u}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18 * u, maxWidth: (vertical ? 940 : 1500) * u}}>
          {STACK.map((t, i) => {
            const s = spring({frame: f - i * 4, fps, config: {damping: 12, stiffness: 160}});
            return (
              <div
                key={t}
                style={{
                  fontSize: 34 * u, fontWeight: 700, color: C.blanco, padding: `${14 * u}px ${28 * u}px`, borderRadius: 999,
                  border: `${2 * u}px solid ${i % 3 === 0 ? C.amarillo : 'rgba(255,255,255,.25)'}`, background: 'rgba(255,255,255,.05)',
                  transform: `scale(${s})`, opacity: Math.min(1, s * 1.5),
                }}
              >
                {t}
              </div>
            );
          })}
        </div>

        <div style={{display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap: 40 * u, transform: `scale(${0.7 + marca * 0.3})`, opacity: marca}}>
          <MarcaD size={160 * u} style={{boxShadow: `0 0 ${70 * u}px rgba(255,196,0,.45)`}} />
          <div style={{textAlign: vertical ? 'center' : 'left'}}>
            <div style={{fontSize: 84 * u, fontWeight: 900, color: C.blanco, letterSpacing: -3 * u, lineHeight: 1}}>Portal DistriElectronic</div>
            <div style={{fontSize: 40 * u, fontWeight: 600, color: C.amarillo, marginTop: 12 * u}}>Formatos de servicio en la nube</div>
          </div>
        </div>

        <div style={{textAlign: 'center', opacity: aparecer(f, 110, 20)}}>
          <div style={{fontSize: 34 * u, color: 'rgba(255,255,255,.7)'}}>Desarrollado por</div>
          <div style={{fontSize: 64 * u, fontWeight: 800, color: C.blanco, letterSpacing: -1.5 * u}}>Andrés Madrid</div>
          <div style={{display: 'inline-block', marginTop: 22 * u, fontSize: 36 * u, fontWeight: 700, color: C.negro, background: C.amarillo, padding: `${14 * u}px ${34 * u}px`, borderRadius: 999}}>
            andresmadrid.vercel.app
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
