import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Fondo} from '../components/Fondo';
import {Icono} from '../components/Icono';
import {Campo} from '../components/PortalUI';
import {Titular} from '../components/Titular';
import {aparecer, C, escribir, FUENTE, parpadeo, useLayout} from '../theme';

/* Tarjeta del formulario compartido: dos personas escribiendo a la vez */
const FormularioCompartido: React.FC<{f: number}> = ({f}) => {
  const remoto = escribir('Se reemplazó el banco 2 de baterías (16 und. de 12 V 9 Ah).', f, 40, 30);
  const local = escribir('Equipo queda operando en línea, carga al 100 %.', f, 80, 28);
  return (
    <div style={{width: 820, background: C.blanco, borderRadius: 18, padding: 30, fontFamily: FUENTE, boxShadow: '0 40px 90px rgba(0,0,0,.5)'}}>
      {/* barra de presencia (#colab) */}
      <div style={{display: 'flex', alignItems: 'center', gap: 10, background: '#eef3ff', border: `1px solid ${C.azulColab}33`, borderRadius: 14, padding: '10px 14px', marginBottom: 22}}>
        {[['J', C.azulColab], ['T', C.amarilloOscuro]].map(([l, col], i) => (
          <div key={l} style={{width: 34, height: 34, borderRadius: '50%', background: col, color: C.blanco, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: i ? -12 : 0, border: `2px solid ${C.blanco}`}}>{l}</div>
        ))}
        <div style={{fontSize: 15, fontWeight: 600, color: C.negro}}>
          <b style={{color: C.azulColab}}>Jefe Demo</b> está editando contigo · en vivo
        </div>
        <span style={{marginLeft: 'auto', width: 10, height: 10, borderRadius: 99, background: C.verde, boxShadow: `0 0 0 ${4 + parpadeo(f) * 3}px ${C.verde}33`}} />
      </div>
      <div style={{fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, color: C.g500, paddingBottom: 6, borderBottom: `2px solid ${C.amarillo}`, display: 'inline-block', marginBottom: 14}}>
        Mantenimiento de UPS · OTT 1520
      </div>
      <Campo etiqueta="Procedimiento" valor={remoto} foco={f >= 40 && f < 130} colorFoco={C.azulColab} quien="Jefe Demo" alto={70} />
      <Campo etiqueta="Diagnóstico" valor={local} foco={f >= 80} colorFoco={C.amarilloOscuro} quien="Tú" alto={70} cursor={f >= 80 && parpadeo(f) === 1} />
      <div style={{fontSize: 13, color: C.g500}}>Cada cambio llega a los demás en una fracción de segundo · gana el último que escribe</div>
    </div>
  );
};

/* Tarjeta de llamada: sonando → en curso con cronómetro */
const TarjetaLlamada: React.FC<{f: number}> = ({f}) => {
  const contesta = 205;
  const enCurso = f >= contesta;
  const seg = Math.max(0, Math.floor((f - contesta) / 30));
  const pulso = (f % 30) / 30;
  return (
    <div style={{width: 520, background: C.negro, color: C.blanco, borderRadius: 26, padding: 30, fontFamily: FUENTE, boxShadow: '0 40px 90px rgba(0,0,0,.6)', border: `1px solid rgba(255,255,255,.1)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{position: 'relative', width: 76, height: 76}}>
          {!enCurso ? <div style={{position: 'absolute', inset: -14 * pulso, borderRadius: '50%', border: `3px solid ${C.amarillo}`, opacity: 1 - pulso}} /> : null}
          <div style={{width: 76, height: 76, borderRadius: '50%', background: C.amarillo, color: C.negro, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800}}>J</div>
        </div>
        <div>
          <div style={{fontSize: 14, color: enCurso ? '#8ee6b0' : C.amarillo, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1}}>
            {enCurso ? `En llamada · 00:${String(seg).padStart(2, '0')}` : 'Llamada entrante'}
          </div>
          <div style={{fontSize: 26, fontWeight: 800}}>Jefe Demo</div>
          <div style={{fontSize: 14, color: 'rgba(255,255,255,.6)'}}>Jefe · audio directo y cifrado (WebRTC)</div>
        </div>
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 24}}>
        {enCurso ? (
          <div style={{flex: 1, height: 56, borderRadius: 16, background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 700}}>
            <Icono nombre="colgar" size={22} /> Colgar
          </div>
        ) : (
          <>
            <div style={{flex: 1, height: 56, borderRadius: 16, background: 'rgba(255,255,255,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>Rechazar</div>
            <div style={{flex: 1, height: 56, borderRadius: 16, background: C.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 700, transform: `scale(${f >= contesta - 8 ? 0.94 : 1})`}}>
              <Icono nombre="telefono" size={22} /> Contestar
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* 53–63 s · Edición en conjunto y llamadas dentro del portal */
export const Colaboracion: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();
  const sForm = spring({frame: f - 6, fps, config: {damping: 15}});
  const sCall = spring({frame: f - 150, fps, config: {damping: 13}});
  const escForm = (vertical ? 1.15 : 1.05) * u;
  const escCall = (vertical ? 1.5 : 1.25) * u;

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{fontFamily: FUENTE, padding: vertical ? `${130 * u}px ${70 * u}px` : `${70 * u}px ${110 * u}px`}}>
        <Titular kicker="Trabajo en equipo" texto="Editan *juntos* y se *llaman* sin salir" tam={(vertical ? 86 : 70) * u} />
        <div
          style={{
            position: 'absolute', left: vertical ? 70 * u : 110 * u, top: vertical ? 470 * u : 300 * u,
            width: 820, transformOrigin: 'top left',
            transform: `scale(${escForm}) translateY(${(1 - sForm) * 200}px) rotate(${-1.5 + Math.sin(f / 30) * 0.5}deg)`, opacity: Math.min(1, sForm * 1.4),
          }}
        >
          <FormularioCompartido f={f} />
        </div>
        <div
          style={{
            position: 'absolute', left: vertical ? 165 * u : 1110 * u, top: vertical ? 1240 * u : 560 * u,
            width: 520, transformOrigin: 'top left',
            transform: `scale(${escCall}) translateX(${(1 - sCall) * 400}px) rotate(${2 + Math.sin(f / 25) * 0.6}deg)`, opacity: Math.min(1, sCall * 1.5),
          }}
        >
          <TarjetaLlamada f={f} />
        </div>
        <div style={{position: 'absolute', bottom: (vertical ? 130 : 60) * u, left: 0, right: 0, textAlign: 'center', fontSize: 32 * u, color: 'rgba(255,255,255,.7)', opacity: aparecer(f, 230)}}>
          Supabase Realtime (WebSockets) · WebRTC
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
