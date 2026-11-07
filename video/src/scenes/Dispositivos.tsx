import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Celular, Portatil, Tableta} from '../components/Dispositivos';
import {Fondo} from '../components/Fondo';
import {Icono} from '../components/Icono';
import {Aviso, BarraLateral, MarcaD, TarjetaHistorial} from '../components/PortalUI';
import {Titular} from '../components/Titular';
import {aparecer, C, FUENTE, useLayout} from '../theme';

/* Textos reales de los avisos del portal (js/notificaciones.js) */
const AVISOS = [
  {titulo: 'Técnico Demo entró al portal', cuerpo: 'Celular · Chrome · 7:58 a. m.', icono: 'campana', en: 50},
  {titulo: 'Técnico Demo empezó un formato nuevo', cuerpo: 'FORMATO DE ACTIVIDADES · Cliente Demo S.A.S.', icono: 'archivo', en: 100},
  {titulo: 'Técnico Demo está editando un formato', cuerpo: 'Mantenimiento de UPS · No. OTT 1520', icono: 'editar', en: 150},
  {titulo: 'Técnico Demo completó y firmó un formato', cuerpo: 'REPORTE TECNICO CCTV · Cliente Demo S.A.S.', icono: 'check', en: 200},
];

const PREFS = ['Entra al portal', 'Empieza un formato nuevo', 'Entra a editar un formato', 'Termina un formato', 'Inicio de sesión en otro equipo'];

/* Celular: barra superior + avisos que van llegando */
const PantallaCelular: React.FC<{f: number}> = ({f}) => {
  const llegados = AVISOS.filter((a) => f >= a.en).length;
  return (
    <div style={{width: 390, height: 844, fontFamily: FUENTE, background: C.g100}}>
      <div style={{height: 100, paddingTop: 44, background: C.negro, display: 'flex', alignItems: 'center', gap: 10, padding: '44px 12px 0', color: C.blanco}}>
        <Icono nombre="menu" size={24} />
        <MarcaD size={34} />
        <div style={{lineHeight: 1.1}}>
          <div style={{fontSize: 14, fontWeight: 700}}>DistriElectronic</div>
          <div style={{fontSize: 11, color: C.amarillo, fontWeight: 600}}>DelCaribe</div>
        </div>
        <div style={{marginLeft: 'auto', position: 'relative'}}>
          <Icono nombre="campana" size={24} />
          {llegados ? <span style={{position: 'absolute', top: -8, right: -10, background: C.rojo, borderRadius: 99, fontSize: 11, fontWeight: 800, padding: '0 6px', lineHeight: '18px'}}>{llegados}</span> : null}
        </div>
      </div>
      <div style={{padding: 14}}>
        <div style={{fontSize: 21, fontWeight: 800, margin: '6px 0 14px'}}>Notificaciones</div>
        <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 10}}>
          {AVISOS.map((a) => {
            const s = spring({frame: f - a.en, fps: 30, config: {damping: 14}});
            if (f < a.en) return null;
            return (
              <div key={a.titulo} style={{transform: `translateX(${(1 - s) * 420}px)`}}>
                <Aviso titulo={a.titulo} cuerpo={a.cuerpo} icono={a.icono} escala={0.92} style={{boxShadow: '0 4px 14px rgba(0,0,0,.1)'}} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* Tablet: historial de formatos */
const PantallaTableta: React.FC<{f: number}> = ({f}) => (
  <div style={{width: 768, height: 1024, fontFamily: FUENTE, background: C.g100, padding: 30}}>
    <div style={{fontSize: 25, fontWeight: 800}}>Historial de Formatos</div>
    <div style={{fontSize: 14, color: C.g500, margin: '4px 0 18px'}}>Edita cualquier formato sin rellenar todo de nuevo.</div>
    <div style={{display: 'flex', gap: 10, marginBottom: 18}}>
      <div style={{flex: 1, background: C.blanco, border: `1.5px solid ${C.g300}`, borderRadius: 10, padding: '10px 14px', color: C.g500, fontSize: 14}}>Buscar por cliente, formato o número…</div>
      <div style={{background: C.amarillo, borderRadius: 10, padding: '10px 16px', fontWeight: 700, fontSize: 14}}>Descargar todos</div>
    </div>
    {[
      ['Correctivo de cámaras', 'REPORTE TECNICO CCTV', 'CCTV-20261017-0012', 'video'],
      ['Mantenimiento UPS 20 kVA', 'Mantenimiento de UPS', 'No. OTT 1520', 'battery'],
      ['Revisión planta 440 Vac', 'Plantas Eléctricas', 'PLE-20261016-0031', 'zap'],
      ['Mantenimiento mini split', 'Aire Acondicionado', 'AA-20261015-0044', 'snow'],
      ['Cableado subestación', 'FORMATO DE ACTIVIDADES', 'ACT-20261014-0040', 'clipboard'],
    ].map(([t, s, n, ic], i) => {
      const o = aparecer(f, 30 + i * 10, 14);
      return (
        <TarjetaHistorial
          key={n} titulo={t} sub={`${s} · Creado: 17/10/26`} mod="Última modificación: hoy · Jefe Demo" numero={n} icono={ic}
          style={{marginBottom: 12, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}
        />
      );
    })}
  </div>
);

/* Portátil: preferencias «Qué me llega» que se van encendiendo */
const PantallaPortatil: React.FC<{f: number}> = ({f}) => (
  <div style={{width: 1280, height: 800, display: 'flex', fontFamily: FUENTE, background: C.g100}}>
    <BarraLateral activo="noti" avisos={AVISOS.filter((a) => f >= a.en).length} />
    <div style={{padding: '34px 40px', flex: 1}}>
      <div style={{fontSize: 25, fontWeight: 800}}>Notificaciones</div>
      <div style={{display: 'flex', gap: 8, margin: '16px 0 20px'}}>
        <span style={{padding: '8px 16px', borderRadius: 999, background: C.blanco, border: `1px solid ${C.g300}`, fontWeight: 600}}>Recientes</span>
        <span style={{padding: '8px 16px', borderRadius: 999, background: C.negro, color: C.amarillo, fontWeight: 700}}>Qué me llega</span>
      </div>
      <div style={{background: C.blanco, borderRadius: 12, boxShadow: '0 4px 18px rgba(0,0,0,.08)', padding: '6px 24px'}}>
        {PREFS.map((p, i) => {
          const on = aparecer(f, 40 + i * 14, 8);
          return (
            <div key={p} style={{display: 'flex', alignItems: 'center', padding: '18px 0', borderBottom: i < PREFS.length - 1 ? `1px solid ${C.g100}` : 'none', fontSize: 17, fontWeight: 600}}>
              {p}
              <div style={{marginLeft: 'auto', width: 52, height: 30, borderRadius: 99, background: on > 0.5 ? C.amarillo : C.g300, position: 'relative'}}>
                <div style={{position: 'absolute', top: 3, left: 3 + on * 22, width: 24, height: 24, borderRadius: '50%', background: C.blanco, boxShadow: '0 1px 4px rgba(0,0,0,.25)'}} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

/* 40–53 s · Una sola app en PC, tablet y celular, con avisos en vivo */
export const Dispositivos: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u, width, height} = useLayout();

  const entra = (retraso: number) => spring({frame: f - retraso, fps, config: {damping: 15, stiffness: 80}});
  const flota = (fase: number, amp = 12) => Math.sin((f + fase) / 26) * amp * u;
  const pl = entra(0), pt = entra(10), pc = entra(18);

  // posiciones (esquina superior izquierda de cada dispositivo)
  const pos = vertical
    ? {lap: {x: 90 * u, y: 520 * u, w: 900 * u}, tab: {x: 40 * u, y: 1000 * u, h: 600 * u}, cel: {x: 600 * u, y: 930 * u, h: 700 * u}}
    : {lap: {x: 470 * u, y: 250 * u, w: 1000 * u}, tab: {x: 120 * u, y: 380 * u, h: 600 * u}, cel: {x: 1440 * u, y: 330 * u, h: 680 * u}};

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{fontFamily: FUENTE}}>
        <div style={{position: 'absolute', left: (vertical ? 70 : 110) * u, top: (vertical ? 130 : 60) * u, right: 70 * u}}>
          <Titular kicker="PC · Tablet · Celular" texto="Una sola app, *avisos* *al* *instante*" tam={(vertical ? 88 : 70) * u} />
        </div>

        <div style={{position: 'absolute', left: pos.lap.x, top: pos.lap.y + (1 - pl) * height * 0.6 + flota(0, 8), opacity: pl}}>
          <Portatil ancho={pos.lap.w}><PantallaPortatil f={f} /></Portatil>
        </div>
        <div style={{position: 'absolute', left: pos.tab.x - (1 - pt) * width * 0.5, top: pos.tab.y + flota(30), transform: `rotate(${-4 + (1 - pt) * -10}deg)`, opacity: pt}}>
          <Tableta alto={pos.tab.h}><PantallaTableta f={f} /></Tableta>
        </div>
        <div style={{position: 'absolute', left: pos.cel.x + (1 - pc) * width * 0.5, top: pos.cel.y + flota(60, 14), transform: `rotate(${5 + (1 - pc) * 10}deg)`, opacity: pc}}>
          <Celular alto={pos.cel.h}><PantallaCelular f={f} /></Celular>
        </div>

        {/* push con la app cerrada: tarjeta grande flotando */}
        {(() => {
          const s = spring({frame: f - 250, fps, config: {damping: 13}});
          return (
            <div
              style={{
                position: 'absolute', width: (vertical ? 900 : 760) * u, left: vertical ? 90 * u : 1060 * u, top: vertical ? 1700 * u : 200 * u,
                opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -120 * u}px) scale(${0.9 + s * 0.1})`,
              }}
            >
              <Aviso escala={1.9 * u} icono="check" titulo="Push con la app cerrada" cuerpo="Cada quien elige qué le llega · funciona sin abrir el portal" />
            </div>
          );
        })()}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
