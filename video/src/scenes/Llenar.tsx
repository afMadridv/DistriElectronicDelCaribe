import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Celular, Portatil} from '../components/Dispositivos';
import {Fondo} from '../components/Fondo';
import {Grabacion} from '../components/Grabacion';
import {Icono} from '../components/Icono';
import {Aviso, Boton, Campo, MarcaD} from '../components/PortalUI';
import {Titular} from '../components/Titular';
import {aparecer, C, escribir, FUENTE, parpadeo, rango, useLayout} from '../theme';
import {PantallaFormulario} from './Formulario';

/* Momentos de la escena (frames). Coinciden con la guía de grabación
   REC-01: elegir formato → datos → actividades → fotos → firma → Guardar. */
const M = {toqueFormato: 40, datos: 55, actividades: 150, fotos: 230, firma: 300, toqueGuardar: 372, fin: 420};

const FORMATOS = [['clipboard', 'Formato de Actividades'], ['battery', 'Mantenimiento de UPS'], ['zap', 'Plantas Eléctricas'], ['snow', 'Aire Acondicionado'], ['video', 'Reporte CCTV']];

/* Toque de dedo (pantallas táctiles) */
const Toque: React.FC<{x: number; y: number; f: number; en: number}> = ({x, y, f, en}) => {
  const p = (f - en) / 14;
  if (p < -0.6 || p > 1) return null;
  const s = Math.max(0, p);
  return (
    <div style={{position: 'absolute', left: x - 28, top: y - 28, width: 56, height: 56, borderRadius: '50%', background: `rgba(255,196,0,${0.45 * (1 - s)})`, border: `3px solid rgba(255,196,0,${1 - s})`, transform: `scale(${0.6 + s * 0.8})`, zIndex: 40}} />
  );
};

/* Maqueta del celular llenando un formato (respaldo de REC-01) */
export const PantallaCelularLlenar: React.FC<{f: number}> = ({f}) => {
  const enFormulario = f >= M.toqueFormato + 8;
  const scroll = rango(f, [M.actividades - 10, M.actividades + 10], [0, 330]) + rango(f, [M.fotos - 10, M.fotos + 10], [0, 260]) + rango(f, [M.firma - 10, M.firma + 10], [0, 90]);
  const guardado = aparecer(f, M.toqueGuardar + 4, 10);

  return (
    <div style={{width: 390, height: 844, background: C.g100, fontFamily: FUENTE, position: 'relative', overflow: 'hidden'}}>
      <div style={{height: 100, background: C.negro, color: C.blanco, display: 'flex', alignItems: 'center', gap: 10, padding: '44px 12px 0', position: 'relative', zIndex: 5}}>
        <Icono nombre="menu" size={24} />
        <MarcaD size={34} />
        <div style={{lineHeight: 1.1}}>
          <div style={{fontSize: 14, fontWeight: 700}}>DistriElectronic</div>
          <div style={{fontSize: 11, color: C.amarillo, fontWeight: 600}}>DelCaribe</div>
        </div>
        <div style={{marginLeft: 'auto'}}><Icono nombre="campana" size={24} /></div>
      </div>

      {!enFormulario ? (
        <div style={{padding: 14}}>
          <div style={{fontSize: 21, fontWeight: 800}}>Generar Formato</div>
          <div style={{fontSize: 13, color: C.g500, margin: '2px 0 14px'}}>Selecciona un formato y completa los datos.</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10}}>
            {FORMATOS.map(([ic, n], i) => (
              <div key={n} style={{background: C.blanco, border: `1.5px solid ${i === 0 && f >= M.toqueFormato - 4 ? C.amarillo : C.g300}`, borderRadius: 12, padding: '16px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: aparecer(f, i * 4, 10), minHeight: 116}}>
                <div style={{width: 36, height: 36, borderRadius: 10, background: C.amarilloSuave, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icono nombre={ic} size={18} /></div>
                <div style={{fontSize: 13, fontWeight: 700, textAlign: 'center'}}>{n}</div>
              </div>
            ))}
          </div>
          <Toque x={14 + 88} y={100 + 14 + 70 + 58} f={f} en={M.toqueFormato} />
        </div>
      ) : (
        <div style={{transform: `translateY(${-scroll}px)`, padding: 14}}>
          <span style={{display: 'inline-block', background: C.negro, color: C.amarillo, fontSize: 11.5, fontWeight: 700, padding: '5px 10px', borderRadius: 999, marginBottom: 12}}>FORMATO DE ACTIVIDADES</span>
          <div style={{background: C.blanco, borderRadius: 12, padding: '18px 14px'}}>
            <Campo etiqueta="Empresa *" valor={escribir('Cliente Demo S.A.S.', f, M.datos, 24)} foco={f < M.datos + 30} cursor={f < M.datos + 30 && parpadeo(f) === 1} alto={48} />
            <Campo etiqueta="Ciudad" valor={escribir('Barranquilla', f, M.datos + 30, 24)} foco={f >= M.datos + 30 && f < M.datos + 55} alto={48} />
            <Campo etiqueta="Fecha *" valor={escribir('17/10/2026', f, M.datos + 55, 30)} foco={f >= M.datos + 55 && f < M.actividades} alto={48} />
            <div style={{fontSize: 13, fontWeight: 800, color: C.g500, textTransform: 'uppercase', letterSpacing: 0.8, borderBottom: `2px solid ${C.amarillo}`, display: 'table', paddingBottom: 6, margin: '18px 0 12px'}}>Actividad realizada</div>
            {['Limpieza de cámaras', 'Cambio de fuente 12 V', 'Prueba de video'].map((a, i) => (
              <div key={a} style={{display: 'grid', gridTemplateColumns: '48px 1fr', gap: 6, marginBottom: 8, opacity: aparecer(f, M.actividades + 10 + i * 20, 8)}}>
                <div style={{border: `1.5px dashed ${C.g300}`, background: C.g100, borderRadius: 8, padding: '10px 8px', fontSize: 15}}>{i + 1}</div>
                <div style={{border: `1.5px solid ${C.g300}`, borderRadius: 8, padding: '10px 8px', fontSize: 15}}>{escribir(a, f, M.actividades + 14 + i * 20, 50)}</div>
              </div>
            ))}
            <div style={{fontSize: 13, fontWeight: 800, color: C.g500, textTransform: 'uppercase', letterSpacing: 0.8, borderBottom: `2px solid ${C.amarillo}`, display: 'table', paddingBottom: 6, margin: '18px 0 12px'}}>Evidencia fotográfica</div>
            <div style={{border: `2px dashed ${C.g300}`, borderRadius: 10, padding: 14, textAlign: 'center', color: C.g500, fontSize: 13, marginBottom: 10}}>
              <Icono nombre="camara" size={18} /> Toca para tomar o agregar fotos
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8}}>
              {['Cámara parqueadero', 'Fuente nueva', 'DVR operando', 'Conectores BNC'].map((d, i) => {
                const o = spring({frame: f - (M.fotos + 14 + i * 10), fps: 30, config: {damping: 12}});
                return (
                  <div key={d} style={{borderRadius: 10, overflow: 'hidden', border: `1px solid ${C.g300}`, background: C.blanco, transform: `scale(${o})`}}>
                    <div style={{height: 90, background: `linear-gradient(135deg, hsl(${200 + i * 25} 30% ${40 + i * 6}%), hsl(${30 + i * 20} 25% ${55 + i * 4}%))`}} />
                    <div style={{fontSize: 10, fontWeight: 700, padding: '4px 6px 0', color: C.g700}}>Figura {i + 1}.</div>
                    <div style={{fontSize: 11, padding: '0 6px 6px'}}>{d}</div>
                  </div>
                );
              })}
            </div>
            <div style={{fontSize: 13, fontWeight: 800, color: C.g500, textTransform: 'uppercase', letterSpacing: 0.8, borderBottom: `2px solid ${C.amarillo}`, display: 'table', paddingBottom: 6, margin: '18px 0 12px'}}>Firmas</div>
            <div style={{height: 150, border: `1.5px solid ${f >= M.firma ? C.amarillo : C.g300}`, borderRadius: 10}}>
              <svg width="100%" height="150" viewBox="0 0 360 150">
                <path d="M30 100 C 50 30, 70 30, 75 90 S 100 130, 115 60 S 145 25, 155 90 C 165 120, 190 115, 205 75 C 215 50, 235 55, 245 85 C 260 110, 290 90, 330 80" fill="none" stroke={C.negro} strokeWidth={3.5} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={rango(f, [M.firma + 8, M.firma + 50], [700, 0], false)} />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* acciones abajo en 2 × 2, como en el celular real */}
      {enFormulario && f >= M.firma + 40 ? (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, background: C.blanco, padding: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, boxShadow: '0 -6px 20px rgba(0,0,0,.08)', opacity: aparecer(f, M.firma + 40, 10), zIndex: 6}}>
          <Boton texto="Vista previa" icono="ojo" />
          <Boton texto="Guardar" icono="guardar" presionado={f >= M.toqueGuardar && f < M.toqueGuardar + 8} />
          <Boton texto="Descargar PDF" icono="descargar" tipo="primario" />
          <Boton texto="WhatsApp" icono="whatsapp" tipo="wsp" />
        </div>
      ) : null}
      <Toque x={293} y={844 - 12 - 22 - 52} f={f} en={M.toqueGuardar} />
      <div style={{position: 'absolute', left: 12, right: 12, bottom: 140, background: C.negro, color: C.blanco, borderRadius: 999, padding: '12px 16px', fontSize: 13, fontWeight: 600, textAlign: 'center', opacity: guardado, transform: `translateY(${(1 - guardado) * 20}px)`, zIndex: 7}}>
        Formato ACT-20261017-0001 guardado
      </div>
    </div>
  );
};

const LLAMADAS = [
  {texto: '5 formatos reales', icono: 'clipboard', en: 20},
  {texto: 'Fotos numeradas', icono: 'camara', en: M.fotos},
  {texto: 'Firma con el dedo', icono: 'editar', en: M.firma},
  {texto: 'Guarda y sigue después', icono: 'guardar', en: M.toqueGuardar},
];

/* 15–29 s · UI walkthrough: llenar un formato (REC-01 celular, REC-02 escritorio) */
export const Llenar: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();
  const sCel = spring({frame: f, fps, config: {damping: 15, stiffness: 90}});
  const sLap = spring({frame: f - 8, fps, config: {damping: 16, stiffness: 80}});

  const celular = (
    <Celular alto={(vertical ? 1240 : 860) * u}>
      <Grabacion archivo="rec-01-celular-llenar.mp4" ancho={390} alto={844}>
        <PantallaCelularLlenar f={f} />
      </Grabacion>
    </Celular>
  );

  const llamadas = LLAMADAS.map((l, i) => {
    const s = spring({frame: f - l.en, fps, config: {damping: 13}});
    return (
      <div key={l.texto} style={{display: 'flex', alignItems: 'center', gap: 14 * u, background: C.blanco, color: C.negro, borderRadius: 999, padding: `${12 * u}px ${24 * u}px ${12 * u}px ${14 * u}px`, fontFamily: FUENTE, fontSize: 30 * u, fontWeight: 800, boxShadow: '0 16px 40px rgba(0,0,0,.4)', opacity: Math.min(1, s * 1.5), transform: `scale(${0.6 + s * 0.4}) translateX(${(1 - s) * (i % 2 ? 80 : -80) * u}px)`}}>
        <span style={{width: 50 * u, height: 50 * u, borderRadius: '50%', background: C.amarillo, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icono nombre={l.icono} size={26 * u} /></span>
        {l.texto}
      </div>
    );
  });

  if (vertical) {
    return (
      <AbsoluteFill>
        <Fondo />
        <AbsoluteFill style={{fontFamily: FUENTE, alignItems: 'center', paddingTop: 110 * u}}>
          <Titular kicker="Así se llena" texto="Desde el *celular*, en sitio" tam={76 * u} align="center" />
          <div style={{marginTop: 40 * u, transform: `translateY(${(1 - sCel) * 900 * u}px)`}}>{celular}</div>
        </AbsoluteFill>
        {/* llamadas alternando a los lados del celular */}
        {llamadas.map((el, i) => (
          <div key={i} style={{position: 'absolute', top: (560 + i * 300) * u, left: i % 2 ? undefined : 40 * u, right: i % 2 ? 40 * u : undefined}}>{el}</div>
        ))}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{fontFamily: FUENTE, padding: `${60 * u}px ${100 * u}px`}}>
        <Titular kicker="Así se llena" texto="En sitio desde el *celular* o en la *oficina*" tam={64 * u} />
        <div style={{position: 'absolute', left: 100 * u, top: 250 * u, transform: `translateY(${(1 - sLap) * 600 * u}px)`, opacity: sLap}}>
          <Portatil ancho={1080 * u}>
            <Grabacion archivo="rec-02-escritorio-llenar.mp4" ancho={1280} alto={800}>
              <PantallaFormulario f={f} />
            </Grabacion>
          </Portatil>
        </div>
        <div style={{position: 'absolute', right: 120 * u, top: 150 * u, transform: `translateY(${(1 - sCel) * 900 * u}px) rotate(3deg)`}}>{celular}</div>
        <div style={{position: 'absolute', left: 100 * u, bottom: 40 * u, display: 'flex', gap: 18 * u}}>
          {llamadas.map((el, i) => <div key={i}>{el}</div>)}
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', right: 70 * u, top: 50 * u, width: 520 * u, opacity: aparecer(f, M.toqueGuardar + 10)}}>
        <Aviso escala={1.25 * u} icono="guardar" titulo="Guardado en el historial" cuerpo="Puedes seguir editándolo y descargarlo después" />
      </div>
    </AbsoluteFill>
  );
};
