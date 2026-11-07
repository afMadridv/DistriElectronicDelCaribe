import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Portatil} from '../components/Dispositivos';
import {Fondo} from '../components/Fondo';
import {Icono} from '../components/Icono';
import {Aviso, BarraLateral, Boton, Campo, Puntero} from '../components/PortalUI';
import {Titular} from '../components/Titular';
import {aparecer, C, escribir, FUENTE, parpadeo, rango, useLayout} from '../theme';

/* Tiempos de la escena (frames a 30 fps) */
const T = {
  empresa: 30, ciudad: 72, fecha: 100, hora: 122,
  scroll1: [160, 190], filas: [192, 216, 240], scroll2: [262, 290],
  firma: [290, 338], cursorA: [338, 366], clicGuardar: 368, cursorB: [392, 412], clicDescargar: 414,
};

const ACTIVIDADES = [
  'Revisión y limpieza de cámaras del parqueadero',
  'Cambio de fuente de poder 12 V en DVR',
  'Ajuste de conectores BNC y prueba de video',
];

/* Pantalla interna del portátil (1280 × 800) */
export const PantallaFormulario: React.FC<{f: number}> = ({f}) => {
  const scroll = rango(f, T.scroll1, [0, 250]) + rango(f, T.scroll2, [0, 140]);
  const empresa = escribir('Cliente Demo S.A.S.', f, T.empresa, 26);
  const ciudad = escribir('Barranquilla', f, T.ciudad, 26);
  const fecha = escribir('17/10/2026', f, T.fecha, 30);
  const hora = escribir('8:00 a. m. - 12:00 m.', f, T.hora, 34);
  const largoFirma = 1400;
  const trazo = rango(f, T.firma, [largoFirma, 0], false);

  // puntero: entra hacia Guardar y luego va a Descargar PDF
  const px = f < T.cursorB[0] ? rango(f, T.cursorA, [700, 919]) : rango(f, T.cursorB, [919, 1076]);
  const py = f < T.cursorB[0] ? rango(f, T.cursorA, [430, 755]) : 755;
  const clic = (en: number) => (f >= en && f < en + 12 ? (f - en) / 12 : 0);

  const guardado = aparecer(f, T.clicGuardar + 4, 12) * (1 - aparecer(f, T.clicGuardar + 55, 10));
  const pdfListo = aparecer(f, T.clicDescargar + 8, 14);

  return (
    <div style={{width: 1280, height: 800, display: 'flex', fontFamily: FUENTE, background: C.g100, position: 'relative'}}>
      <BarraLateral activo="generar" />
      <div style={{flex: 1, position: 'relative', overflow: 'hidden'}}>
        <div style={{padding: '30px 40px', transform: `translateY(${-scroll}px)`}}>
          <div style={{fontSize: 25, fontWeight: 800, letterSpacing: -0.4}}>Generar Formato</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, margin: '14px 0 16px'}}>
            <Boton texto="← Cambiar formato" />
            <span style={{background: C.negro, color: C.amarillo, fontSize: 13, fontWeight: 700, padding: '6px 14px', borderRadius: 999}}>FORMATO DE ACTIVIDADES</span>
          </div>
          <div style={{background: C.blanco, borderRadius: 12, padding: 26, boxShadow: '0 4px 18px rgba(0,0,0,.08)', paddingBottom: 120}}>
            <Seccion texto="Datos generales" />
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 14px'}}>
              <Campo etiqueta="Empresa *" valor={empresa} foco={f >= T.empresa && f < T.ciudad} cursor={f >= T.empresa && f < T.ciudad && parpadeo(f) === 1} />
              <Campo etiqueta="Ciudad" valor={ciudad} foco={f >= T.ciudad && f < T.fecha} cursor={f >= T.ciudad && f < T.fecha && parpadeo(f) === 1} />
              <Campo etiqueta="Fecha *" valor={fecha} foco={f >= T.fecha && f < T.hora} />
              <Campo etiqueta="Hora de servicio" valor={hora} foco={f >= T.hora && f < T.scroll1[0]} />
            </div>
            <Seccion texto="Actividad realizada" />
            <div style={{display: 'grid', gridTemplateColumns: '70px 1fr', gap: 8, fontSize: 12, color: C.g500, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6}}>
              <span>Ítem</span><span>Descripción</span>
            </div>
            {ACTIVIDADES.map((a, i) => {
              const o = aparecer(f, T.filas[i], 10);
              return (
                <div key={a} style={{display: 'grid', gridTemplateColumns: '70px 1fr', gap: 8, marginBottom: 8, opacity: o, transform: `translateX(${(1 - o) * 40}px)`}}>
                  <div style={{border: `1.5px dashed ${C.g300}`, background: C.g100, borderRadius: 8, padding: '7px 10px', fontSize: 14}}>{i + 1}</div>
                  <div style={{border: `1.5px solid ${f >= T.filas[i] && f < T.filas[i] + 24 ? C.amarillo : C.g300}`, borderRadius: 8, padding: '7px 10px', fontSize: 14}}>
                    {escribir(a, f, T.filas[i] + 4, 60)}
                  </div>
                </div>
              );
            })}
            <div style={{display: 'inline-flex', marginTop: 4}}><Boton texto="+ Agregar fila" style={{fontSize: 13, padding: '6px 12px'}} /></div>
            <Seccion texto="Firmas" />
            <div style={{fontSize: 13, fontWeight: 600, color: C.g700, marginBottom: 6}}>Firma del técnico</div>
            <div style={{height: 150, border: `1.5px solid ${f >= T.firma[0] && f < T.firma[1] + 10 ? C.amarillo : C.g300}`, borderRadius: 10, position: 'relative'}}>
              <svg width="100%" height="150" viewBox="0 0 900 150">
                <path
                  d="M60 110 C 90 30, 120 30, 130 95 S 170 140, 190 60 S 230 20, 250 90 C 265 130, 300 130, 320 70 C 330 40, 350 40, 360 85 C 372 125, 400 120, 420 80 L 450 70 C 480 62, 500 100, 530 96 C 560 92, 575 55, 610 60 C 650 66, 640 110, 690 104 C 730 99, 760 70, 820 74"
                  fill="none" stroke={C.negro} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
                  strokeDasharray={largoFirma} strokeDashoffset={trazo}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* barra de acciones (Vista previa · Guardar · Descargar PDF · WhatsApp) */}
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 0, height: 92, background: C.blanco, borderTop: `1px solid ${C.g100}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', boxShadow: '0 -8px 24px rgba(0,0,0,.06)'}}>
          <Boton texto="Vista previa" icono="ojo" style={{width: 160}} />
          <div style={{marginLeft: 'auto', display: 'flex', gap: 10}}>
            <Boton texto="Guardar" icono="guardar" style={{width: 120}} presionado={clic(T.clicGuardar) > 0} />
            <Boton texto="Descargar PDF" icono="descargar" tipo="primario" style={{width: 175}} presionado={clic(T.clicDescargar) > 0} />
            <Boton icono="whatsapp" tipo="wsp" style={{width: 46}} />
          </div>
        </div>

        {/* toast «guardado» */}
        <div style={{position: 'absolute', left: '50%', bottom: 112, transform: `translate(-50%, ${(1 - guardado) * 30}px)`, opacity: guardado, background: C.negro, color: C.blanco, borderLeft: `4px solid ${C.amarillo}`, padding: '12px 22px', borderRadius: 999, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap'}}>
          Formato ACT-20261017-0001 guardado. Puedes seguir editándolo.
        </div>
      </div>

      {/* aviso «PDF listo» arriba a la derecha */}
      <div style={{position: 'absolute', top: 18, right: 18, width: 380, opacity: pdfListo, transform: `translateY(${(1 - pdfListo) * -30}px)`}}>
        <Aviso icono="descargar" titulo="PDF ACT-20261017-0001 listo" cuerpo="FORMATO DE ACTIVIDADES · Cliente Demo S.A.S." accion="Abrir" />
      </div>

      {f >= T.cursorA[0] ? <Puntero x={px} y={py} clic={Math.max(clic(T.clicGuardar), clic(T.clicDescargar))} /> : null}
    </div>
  );
};

const Seccion: React.FC<{texto: string}> = ({texto}) => (
  <div style={{fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, color: C.g500, margin: '20px 0 12px', paddingBottom: 6, borderBottom: `2px solid ${C.amarillo}`, display: 'table'}}>
    {texto}
  </div>
);

const PASOS = [
  {n: '1', texto: 'Llena en minutos', icono: 'editar', desde: 0},
  {n: '2', texto: 'Firma con el dedo', icono: 'clipboard', desde: T.firma[0]},
  {n: '3', texto: 'Guarda, descarga o envía', icono: 'descargar', desde: T.cursorA[0]},
];

/* 14–29 s · El formulario en acción dentro del portátil */
export const Formulario: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();
  const entra = spring({frame: f, fps, config: {damping: 16, stiffness: 90}});
  const ancho = vertical ? 1000 * u : 1180 * u;

  const pasoActual = PASOS.reduce((acc, p, i) => (f >= p.desde ? i : acc), 0);

  const pasos = (
    <div style={{display: 'flex', flexDirection: 'column', gap: 22 * u}}>
      {PASOS.map((p, i) => {
        const activo = i === pasoActual;
        const visible = aparecer(f, 10 + i * 8, 16);
        return (
          <div key={p.n} style={{display: 'flex', alignItems: 'center', gap: 22 * u, opacity: visible * (activo ? 1 : 0.45), transform: `scale(${activo ? 1 : 0.94})`, transformOrigin: 'left center'}}>
            <div style={{width: 74 * u, height: 74 * u, borderRadius: 20 * u, background: activo ? C.amarillo : 'rgba(255,255,255,.08)', color: activo ? C.negro : C.blanco, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <Icono nombre={p.icono} size={36 * u} />
            </div>
            <div style={{fontSize: 46 * u, fontWeight: 800, color: C.blanco, letterSpacing: -1}}>{p.texto}</div>
          </div>
        );
      })}
    </div>
  );

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill
        style={{
          fontFamily: FUENTE, display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center',
          justifyContent: 'center', gap: (vertical ? 70 : 70) * u, padding: vertical ? `${130 * u}px ${40 * u}px` : `0 ${70 * u}px`,
        }}
      >
        {vertical ? <Titular kicker="En vivo" texto="Del campo al *PDF*" tam={96 * u} align="center" /> : null}
        <div style={{transform: `perspective(${2400 * u}px) rotateX(${(1 - entra) * 25}deg) translateY(${(1 - entra) * 260 * u}px) scale(${0.85 + entra * 0.15})`, opacity: Math.min(1, entra * 1.5)}}>
          <Portatil ancho={ancho}>
            <PantallaFormulario f={f} />
          </Portatil>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 40 * u, width: vertical ? 'auto' : 520 * u}}>
          {!vertical ? <Titular kicker="En vivo" texto="Del campo al *PDF*" tam={84 * u} /> : null}
          {pasos}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
