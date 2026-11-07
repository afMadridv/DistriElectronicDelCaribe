import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Portatil} from '../components/Dispositivos';
import {Fondo} from '../components/Fondo';
import {Grabacion} from '../components/Grabacion';
import {Icono} from '../components/Icono';
import {BarraLateral, Boton, Campo, Puntero, TarjetaHistorial} from '../components/PortalUI';
import {Titular} from '../components/Titular';
import {aparecer, C, escribir, FUENTE, rango, useLayout} from '../theme';

/* Momentos (frames) que sigue también la guía de REC-05 */
const M = {busca: 20, detalles: 120, cierraDetalles: 195, zip: 225};

const LISTA = [
  {t: 'Mantenimiento UPS 20 kVA', s: 'Mantenimiento de UPS', n: 'No. OTT 1520', ic: 'battery', ups: true},
  {t: 'Correctivo de cámaras', s: 'REPORTE TECNICO CCTV', n: 'CCTV-20261017-0012', ic: 'video', ups: false},
  {t: 'UPS Colombia Solar', s: 'Mantenimiento de UPS', n: 'No. OTT 1498', ic: 'battery', ups: true},
  {t: 'Revisión planta 440 Vac', s: 'Plantas Eléctricas', n: 'PLE-20261016-0031', ic: 'zap', ups: false},
  {t: 'Mantenimiento mini split', s: 'Aire Acondicionado', n: 'AA-20261015-0044', ic: 'snow', ups: false},
];

/* Historial en el escritorio (respaldo de REC-05) */
const PantallaHistorial: React.FC<{f: number}> = ({f}) => {
  const busqueda = escribir('UPS', f, M.busca, 8);
  const filtra = rango(f, [M.busca + 14, M.busca + 26], [0, 1]);
  const modal = aparecer(f, M.detalles, 10) * (1 - aparecer(f, M.cierraDetalles, 8));
  const zip = aparecer(f, M.zip + 10, 10);
  const px = f < M.detalles ? rango(f, [60, M.detalles - 4], [600, 1196]) : f < M.zip ? rango(f, [M.cierraDetalles, M.zip - 4], [930, 1150]) : 1150;
  const py = f < M.detalles ? rango(f, [60, M.detalles - 4], [300, 168]) : f < M.zip ? rango(f, [M.cierraDetalles, M.zip - 4], [560, 106]) : 106;
  const clic = (en: number) => (f >= en - 4 && f < en + 8 ? (f - en + 4) / 12 : 0);

  return (
    <div style={{width: 1280, height: 800, display: 'flex', background: C.g100, fontFamily: FUENTE, position: 'relative'}}>
      <BarraLateral activo="historial" />
      <div style={{flex: 1, padding: '30px 40px'}}>
        <div style={{fontSize: 25, fontWeight: 800}}>Historial de Formatos</div>
        <div style={{fontSize: 14, color: C.g500, margin: '3px 0 18px'}}>Edita cualquier formato sin rellenar todo de nuevo.</div>
        <div style={{display: 'flex', gap: 10, marginBottom: 18}}>
          <div style={{width: 380, background: C.blanco, border: `1.5px solid ${f >= M.busca && f < M.detalles ? C.amarillo : C.g300}`, borderRadius: 10, padding: '10px 14px', fontSize: 15, color: busqueda ? C.negro : C.g500}}>
            {busqueda || 'Buscar por cliente, formato o número…'}
          </div>
          <div style={{marginLeft: 'auto', display: 'flex', gap: 8}}>
            <Boton texto="Importar" />
            <Boton texto="Descargar todos" tipo="primario" presionado={clic(M.zip) > 0} />
          </div>
        </div>
        {LISTA.map((c) => {
          const oculto = !c.ups ? filtra : 0;
          if (oculto >= 1) return null;
          return (
            <div key={c.n} style={{position: 'relative', marginBottom: 10 * (1 - oculto), opacity: 1 - oculto, transform: `scaleY(${1 - oculto})`, transformOrigin: 'top'}}>
              <TarjetaHistorial titulo={c.t} sub={`${c.s} · Creado: 17/10/26 · Técnico Demo`} mod="Última modificación: hoy, 10:42 a. m. · Jefe Demo" numero={c.n} icono={c.ic} style={{paddingRight: 250}} />
              <div style={{position: 'absolute', right: 18, top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 6}}>
                <Boton texto="Editar" tipo="primario" style={{fontSize: 13, padding: '6px 12px'}} />
                <Boton texto="PDF" style={{fontSize: 13, padding: '6px 12px'}} />
                <Boton icono="whatsapp" style={{padding: 6, color: C.wspOscuro}} />
                <Boton icono="editar" style={{padding: 6}} />
              </div>
            </div>
          );
        })}
      </div>

      {/* «Nombre y fechas» */}
      {modal > 0 ? (
        <div style={{position: 'absolute', inset: 0, background: `rgba(10,10,10,${0.55 * modal})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{width: 560, background: C.blanco, borderRadius: 16, padding: 28, transform: `translateY(${(1 - modal) * 30}px)`, opacity: modal}}>
            <div style={{fontSize: 18, fontWeight: 800, marginBottom: 12}}>Nombre y fechas</div>
            <div style={{background: C.g100, borderRadius: 10, padding: '9px 12px', fontSize: 13, fontWeight: 600, color: C.g700, marginBottom: 16}}>Mantenimiento de UPS · No. OTT 1520 · Cliente Demo S.A.S.</div>
            <Campo etiqueta="Nombre del archivo" valor={escribir('UPS 20 kVA - Cliente Demo - Oct 2026', f, M.detalles + 12, 40)} foco />
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
              <Campo etiqueta="Creado" valor="17/10/2026 08:05 a. m." />
              <Campo etiqueta="Última modificación" valor="17/10/2026 10:42 a. m." />
            </div>
            <div style={{display: 'flex', gap: 10}}>
              <Boton texto="Editar contenido" icono="editar" />
              <Boton texto="Cancelar" style={{marginLeft: 'auto'}} />
              <Boton texto="Guardar" tipo="primario" presionado={f >= M.cierraDetalles - 6} />
            </div>
          </div>
        </div>
      ) : null}

      <div style={{position: 'absolute', left: '50%', bottom: 26, transform: `translate(-50%, ${(1 - zip) * 30}px)`, opacity: zip, background: C.negro, color: C.blanco, borderLeft: `4px solid ${C.amarillo}`, padding: '12px 22px', borderRadius: 999, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap'}}>
        ZIP listo con 12 formatos · cada PDF se puede volver a importar
      </div>
      <Puntero x={px} y={py} clic={Math.max(clic(M.detalles), clic(M.zip))} />
    </div>
  );
};

const FUNCIONES = [
  {texto: 'Busca al instante', detalle: 'cliente, formato, número o quién lo modificó', icono: 'ojo', en: M.busca},
  {texto: 'Nombre y fechas', detalle: 'el PDF sale con el nombre que elijas', icono: 'editar', en: M.detalles},
  {texto: 'Respaldo en ZIP', detalle: 'todos los PDF en un solo archivo', icono: 'descargar', en: M.zip},
  {texto: 'Importar y editar', detalle: 'el PDF trae sus datos: vuelve al formulario', icono: 'archivo', en: M.zip + 30},
];

/* 51–61 s · UI walkthrough: historial, edición y respaldo (REC-05) */
export const Historial: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();
  const sLap = spring({frame: f, fps, config: {damping: 16, stiffness: 85}});

  const lista = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 18 * u}}>
      {FUNCIONES.map((fn) => {
        const s = spring({frame: f - fn.en, fps, config: {damping: 14}});
        return (
          <div key={fn.texto} style={{display: 'flex', alignItems: 'center', gap: 20 * u, opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 120 * u}px)`}}>
            <div style={{width: 70 * u, height: 70 * u, borderRadius: 20 * u, background: C.amarillo, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <Icono nombre={fn.icono} size={34 * u} color={C.negro} />
            </div>
            <div>
              <div style={{fontSize: 40 * u, fontWeight: 800, color: C.blanco, letterSpacing: -1}}>{fn.texto}</div>
              <div style={{fontSize: 24 * u, color: 'rgba(255,255,255,.65)'}}>{fn.detalle}</div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const portatil = (
    <Portatil ancho={(vertical ? 980 : 1100) * u}>
      <Grabacion archivo="rec-05-historial.mp4" ancho={1280} alto={800}>
        <PantallaHistorial f={f} />
      </Grabacion>
    </Portatil>
  );

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill
        style={{
          fontFamily: FUENTE, display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', justifyContent: 'center',
          gap: 60 * u, padding: vertical ? `${110 * u}px ${50 * u}px` : `0 ${80 * u}px`,
        }}
      >
        {vertical ? <Titular kicker="Historial" texto="Todo guardado, *nada* *se* *pierde*" tam={82 * u} align="center" /> : null}
        <div style={{transform: `perspective(${2400 * u}px) rotateY(${(1 - sLap) * (vertical ? 0 : 20)}deg) translateY(${(1 - sLap) * 500 * u}px)`, opacity: sLap}}>{portatil}</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 40 * u, width: vertical ? 'auto' : 600 * u}}>
          {!vertical ? <Titular kicker="Historial" texto="Todo guardado, *nada* *se* *pierde*" tam={66 * u} /> : null}
          {lista}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
