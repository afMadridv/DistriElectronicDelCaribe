import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Portatil} from '../components/Dispositivos';
import {Fondo} from '../components/Fondo';
import {Grabacion} from '../components/Grabacion';
import {Icono} from '../components/Icono';
import {BarraLateral, Boton} from '../components/PortalUI';
import {Titular} from '../components/Titular';
import {aparecer, C, FUENTE, useLayout} from '../theme';
import {HojaPDF} from './Compartir';

const DESCRIPCIONES = ['Cámara parqueadero', 'Fuente 12 V nueva', 'DVR operando', 'Conectores BNC', 'Prueba de video', 'Gabinete cerrado'];

/* Hoja de registro fotográfico (pdf.js: 6 fotos por hoja, «Figura N.») */
const HojaFotos: React.FC<{f: number; inicio: number}> = ({f, inicio}) => (
  <div style={{width: 612, height: 792, background: C.blanco, padding: '30px 45px', fontFamily: 'Helvetica, Arial, sans-serif', boxShadow: '0 30px 80px rgba(0,0,0,.5)', position: 'relative'}}>
    <div style={{display: 'flex', alignItems: 'center', borderBottom: '1.5px solid #000', paddingBottom: 8, marginBottom: 16}}>
      <Img src={staticFile('logo.png')} style={{width: 110, height: 55, objectFit: 'contain'}} />
      <div style={{flex: 1, textAlign: 'center', fontWeight: 700, fontSize: 14}}>REGISTRO FOTOGRÁFICO</div>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
      {DESCRIPCIONES.map((d, i) => {
        const s = spring({frame: f - inicio - i * 9, fps: 30, config: {damping: 13}});
        return (
          <div key={d} style={{border: '1px solid #bbb', transform: `scale(${s})`, opacity: s}}>
            <div style={{height: 170, background: `linear-gradient(135deg, hsl(${200 + i * 22} 28% ${38 + i * 5}%), hsl(${30 + i * 18} 25% ${55 + i * 3}%))`}} />
            <div style={{fontSize: 10, padding: '5px 6px'}}><b>Figura {i + 1}.</b> {d}</div>
          </div>
        );
      })}
    </div>
  </div>
);

/* Vista previa del portal: formulario a la izquierda, PDF a la derecha (respaldo de REC-03) */
const PantallaVistaPrevia: React.FC<{f: number}> = ({f}) => (
  <div style={{width: 1280, height: 800, display: 'flex', background: C.g100, fontFamily: FUENTE}}>
    <BarraLateral activo="generar" />
    <div style={{flex: 1, display: 'grid', gridTemplateColumns: '1fr 480px', gap: 20, padding: 24}}>
      <div style={{background: C.blanco, borderRadius: 12, padding: 22, display: 'flex', flexDirection: 'column', gap: 12}}>
        {['Empresa', 'Fecha', 'Actividad realizada', 'Material utilizado', 'Firmas'].map((t) => (
          <div key={t}>
            <div style={{fontSize: 12, fontWeight: 600, color: C.g700, marginBottom: 4}}>{t}</div>
            <div style={{height: 36, border: `1.5px solid ${C.g300}`, borderRadius: 8}} />
          </div>
        ))}
        <div style={{marginTop: 'auto', display: 'flex', gap: 8}}>
          <Boton texto="Vista previa" icono="ojo" presionado={f >= 18 && f < 26} />
          <Boton texto="Descargar PDF" icono="descargar" tipo="primario" style={{marginLeft: 'auto'}} />
        </div>
      </div>
      <div style={{background: C.blanco, borderRadius: 12, overflow: 'hidden', opacity: aparecer(f, 28, 12)}}>
        <div style={{background: C.negro, color: C.blanco, fontSize: 13, fontWeight: 600, padding: '10px 14px'}}>Vista previa</div>
        <div style={{transform: 'scale(0.75)', transformOrigin: 'top left', padding: 10}}><HojaPDF f={f * 2} /></div>
      </div>
    </div>
  </div>
);

const CIFRAS = [
  {valor: 6, texto: 'fotos por hoja', icono: 'camara'},
  {valor: 16, texto: 'filas que crecen', icono: 'clipboard'},
  {valor: 5, texto: 'plantillas originales', icono: 'archivo'},
  {valor: 1, texto: 'PDF con sus datos adentro', icono: 'descargar'},
];

/* 29–40 s · El PDF: tinta azul sobre la plantilla, fotos numeradas, hojas que se cuentan solas */
export const PDF: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();
  const abanico = spring({frame: f - 150, fps, config: {damping: 16}});
  const escHoja = (vertical ? 0.6 : 0.82) * u;

  const hojas = (
    <div style={{position: 'relative', width: 612 * escHoja * 1.5, height: 842 * escHoja}}>
      <div style={{position: 'absolute', left: abanico * 300 * escHoja, top: 0, transform: `scale(${escHoja}) rotate(${abanico * 6}deg)`, transformOrigin: 'top left', opacity: abanico}}>
        <HojaFotos f={f} inicio={160} />
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${escHoja}) rotate(${-abanico * 4}deg)`, transformOrigin: 'top left'}}>
        <HojaPDF f={f} />
      </div>
    </div>
  );

  const cifras = (
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 * u}}>
      {CIFRAS.map((c, i) => {
        const s = spring({frame: f - 60 - i * 12, fps, config: {damping: 14}});
        return (
          <div key={c.texto} style={{display: 'flex', alignItems: 'center', gap: 16 * u, background: 'rgba(255,255,255,.07)', borderRadius: 20 * u, padding: `${16 * u}px ${20 * u}px`, opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 40 * u}px)`}}>
            <Icono nombre={c.icono} size={36 * u} color={C.amarillo} />
            <div>
              <div style={{fontSize: 50 * u, fontWeight: 900, color: C.blanco, lineHeight: 1}}>{Math.round(interpolate(s, [0, 1], [0, c.valor]))}</div>
              <div style={{fontSize: 21 * u, color: 'rgba(255,255,255,.7)', fontWeight: 600}}>{c.texto}</div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const portatil = (
    <Portatil ancho={(vertical ? 800 : 820) * u}>
      <Grabacion archivo="rec-03-vista-previa.mp4" ancho={1280} alto={800}>
        <PantallaVistaPrevia f={f} />
      </Grabacion>
    </Portatil>
  );
  const sLap = spring({frame: f - 20, fps, config: {damping: 15}});

  if (vertical) {
    return (
      <AbsoluteFill>
        <Fondo />
        <AbsoluteFill style={{fontFamily: FUENTE, padding: `${100 * u}px ${70 * u}px`, gap: 34 * u, alignItems: 'center'}}>
          <Titular kicker="El resultado" texto="El *PDF* de siempre, sin tocar el diseño" tam={76 * u} align="center" />
          <div style={{transform: `translateY(${(1 - sLap) * 500 * u}px)`, opacity: sLap}}>{portatil}</div>
          <div style={{alignSelf: 'flex-start', marginLeft: 20 * u}}>{hojas}</div>
          <div style={{width: '100%'}}>{cifras}</div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{fontFamily: FUENTE, padding: `${50 * u}px ${100 * u}px`}}>
        <Titular kicker="El resultado" texto="El *PDF* de siempre, sin tocar el diseño" tam={62 * u} />
        <div style={{position: 'absolute', left: 100 * u, top: 200 * u}}>{hojas}</div>
        <div style={{position: 'absolute', right: 100 * u, top: 190 * u, width: 820 * u, display: 'flex', flexDirection: 'column', gap: 30 * u}}>
          <div style={{transform: `translateX(${(1 - sLap) * 800 * u}px)`, opacity: sLap}}>{portatil}</div>
          {cifras}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
