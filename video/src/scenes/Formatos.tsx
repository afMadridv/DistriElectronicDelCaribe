import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fondo} from '../components/Fondo';
import {Icono} from '../components/Icono';
import {Titular} from '../components/Titular';
import {aparecer, C, FUENTE, useLayout} from '../theme';

/* Los 5 formatos reales de la empresa (js/formats.js) */
const FORMATOS = [
  {nombre: 'Formato de Actividades', prefijo: 'ACT', icono: 'clipboard'},
  {nombre: 'Mantenimiento de UPS', prefijo: 'OTT', icono: 'battery'},
  {nombre: 'Plantas Eléctricas', prefijo: 'PLE', icono: 'zap'},
  {nombre: 'Aire Acondicionado', prefijo: 'AA', icono: 'snow'},
  {nombre: 'Reporte CCTV', prefijo: 'CCTV', icono: 'video'},
];

/* 6–14 s · Qué resuelve: 5 formatos en papel → un portal */
export const Formatos: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();

  const anchoTarjeta = vertical ? 860 * u : 300 * u;
  const altoTarjeta = vertical ? 170 * u : 330 * u;

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill
        style={{
          padding: vertical ? `${170 * u}px ${110 * u}px` : `${110 * u}px ${130 * u}px`,
          display: 'flex', flexDirection: 'column', gap: 60 * u, fontFamily: FUENTE,
        }}
      >
        <Titular kicker="El reto" texto="5 formatos de servicio, *un* *solo* *portal*" tam={(vertical ? 92 : 86) * u} />
        <div
          style={{
            display: 'flex', flexDirection: vertical ? 'column' : 'row', gap: 26 * u,
            justifyContent: 'center', alignItems: 'center', flex: 1,
          }}
        >
          {FORMATOS.map((fm, i) => {
            const s = spring({frame: f - 22 - i * 7, fps, config: {damping: 13, stiffness: 120}});
            const flota = Math.sin((f + i * 20) / 22) * 6 * u;
            return (
              <div
                key={fm.prefijo}
                style={{
                  width: anchoTarjeta, height: altoTarjeta, background: C.blanco, borderRadius: 26 * u,
                  display: 'flex', flexDirection: vertical ? 'row' : 'column', alignItems: 'center',
                  justifyContent: vertical ? 'flex-start' : 'center', gap: 26 * u, padding: 30 * u,
                  boxShadow: '0 30px 60px rgba(0,0,0,.4)', border: `${3 * u}px solid ${C.amarillo}`,
                  opacity: Math.min(1, s * 1.5),
                  transform: `translateY(${(1 - s) * 300 * u + flota}px) rotate(${(1 - s) * (i % 2 ? 8 : -8)}deg)`,
                }}
              >
                <div style={{width: 100 * u, height: 100 * u, borderRadius: 26 * u, background: C.amarilloSuave, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                  <Icono nombre={fm.icono} size={52 * u} color={C.negro} />
                </div>
                <div style={{textAlign: vertical ? 'left' : 'center'}}>
                  <div style={{fontSize: 34 * u, fontWeight: 800, lineHeight: 1.15, color: C.negro}}>{fm.nombre}</div>
                  <div style={{marginTop: 12 * u, display: 'inline-block', background: C.negro, color: C.amarillo, fontSize: 24 * u, fontWeight: 800, padding: `${5 * u}px ${16 * u}px`, borderRadius: 99}}>
                    {fm.prefijo}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{fontSize: 38 * u, color: 'rgba(255,255,255,.75)', fontWeight: 500, textAlign: vertical ? 'left' : 'center', opacity: aparecer(f, 80, 20)}}>
          Se llenan desde el celular y el PDF sale <b style={{color: C.amarillo}}>sobre la plantilla original</b>.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
