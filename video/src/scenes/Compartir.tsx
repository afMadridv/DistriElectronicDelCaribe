import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Celular} from '../components/Dispositivos';
import {Fondo} from '../components/Fondo';
import {Grabacion} from '../components/Grabacion';
import {Icono} from '../components/Icono';
import {Titular} from '../components/Titular';
import {aparecer, C, escribir, FUENTE, rango, useLayout} from '../theme';

const ARCHIVO = 'FORMATO DE ACTIVIDADES - ACT-20261017-0001.pdf';

/* Hoja A4 (595 × 842) que se rellena como lo hace pdf.js: tinta azul
   sobre la plantilla y casillas en cian. */
export const HojaPDF: React.FC<{f: number}> = ({f}) => {
  const linea = (i: number) => rango(f, [10 + i * 3, 30 + i * 3], [0, 1]);
  const filas = [
    'Revisión y limpieza de cámaras del parqueadero',
    'Cambio de fuente de poder 12 V en DVR',
    'Ajuste de conectores BNC y prueba de video',
    'Configuración de grabación por movimiento',
  ];
  const tinta = {color: C.tinta, fontFamily: 'Helvetica, Arial, sans-serif', fontSize: 11};
  return (
    <div style={{width: 595, height: 842, background: C.blanco, position: 'relative', padding: 40, fontFamily: 'Times New Roman, serif', color: '#000', boxShadow: '0 30px 80px rgba(0,0,0,.5)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1.5px solid #000', paddingBottom: 10}}>
        <Img src={staticFile('logo.png')} style={{width: 120, height: 60, objectFit: 'contain'}} />
        <div style={{flex: 1, textAlign: 'center', fontWeight: 700, fontSize: 18}}>FORMATO DE ACTIVIDADES</div>
        <div style={{fontSize: 10, textAlign: 'right'}}>No.<br /><span style={tinta}>{escribir('ACT-20261017-0001', f, 20, 40)}</span></div>
      </div>
      {[['EMPRESA', 'Cliente Demo S.A.S.'], ['CIUDAD', 'Barranquilla'], ['FECHA', '17/10/2026'], ['HORA', '8:00 a. m. - 12:00 m.']].map(([k, v], i) => (
        <div key={k} style={{display: 'flex', gap: 10, marginTop: 12, fontSize: 11, fontWeight: 700}}>
          <span style={{width: 70}}>{k}:</span>
          <div style={{flex: 1, borderBottom: '0.8px solid #000', transformOrigin: 'left', transform: `scaleX(${linea(i)})`}}>
            <span style={tinta}>{escribir(v, f, 30 + i * 10, 45)}</span>
          </div>
        </div>
      ))}
      <div style={{marginTop: 22, border: '1px solid #000'}}>
        <div style={{display: 'grid', gridTemplateColumns: '60px 1fr', background: '#eee', fontSize: 10, fontWeight: 700, borderBottom: '1px solid #000'}}>
          <span style={{padding: 4, borderRight: '1px solid #000'}}>ITEM</span><span style={{padding: 4}}>ACTIVIDAD REALIZADA</span>
        </div>
        {Array.from({length: 9}).map((_, i) => (
          <div key={i} style={{display: 'grid', gridTemplateColumns: '60px 1fr', height: 22, borderBottom: i < 8 ? '0.5px solid #000' : 'none'}}>
            <span style={{...tinta, borderRight: '1px solid #000', textAlign: 'center', paddingTop: 4}}>{filas[i] && f > 70 + i * 12 ? i + 1 : ''}</span>
            <span style={{...tinta, padding: '4px 6px'}}>{filas[i] ? escribir(filas[i], f, 70 + i * 12, 90) : ''}</span>
          </div>
        ))}
      </div>
      <div style={{display: 'flex', gap: 22, marginTop: 20, fontSize: 10, fontWeight: 700}}>
        {['PREVENTIVO', 'CORRECTIVO', 'INSTALACIÓN'].map((t, i) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <div style={{width: 14, height: 14, border: '1px solid #000', background: i === 1 && f > 130 ? C.cian : 'transparent', transform: `scale(${i === 1 ? 1 + 0.3 * Math.max(0, 1 - Math.abs(f - 133) / 6) : 1})`}} />
            {t}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 40, right: 40, bottom: 50, display: 'flex', gap: 30}}>
        {['FIRMA DEL FUNCIONARIO', 'FIRMA DEL TÉCNICO'].map((t, i) => (
          <div key={t} style={{flex: 1, textAlign: 'center', fontSize: 9, fontWeight: 700}}>
            <svg width="160" height="50" viewBox="0 0 160 50">
              <path d="M10 35 C 30 5, 45 5, 50 30 S 70 48, 80 20 S 105 10, 115 32 C 125 45, 140 30, 150 22" fill="none" stroke={C.tinta} strokeWidth={2}
                strokeDasharray={260} strokeDashoffset={rango(f, [140 + i * 12, 165 + i * 12], [260, 0], false)} />
            </svg>
            <div style={{borderTop: '1px solid #000', paddingTop: 3}}>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* Pantalla del celular: visor del PDF → Compartir → WhatsApp → chat */
export const PantallaCompartir: React.FC<{f: number}> = ({f}) => {
  const hoja = spring({frame: f - 150, fps: 30, config: {damping: 16}});
  const toqueWsp = f >= 200 && f < 214;
  const enLista = f >= 214;
  const elegido = f >= 242;
  const enChat = f >= 266;
  const burbuja = spring({frame: f - 276, fps: 30, config: {damping: 13}});
  const leido = f >= 320;

  if (enChat) {
    return (
      <div style={{width: 390, height: 844, background: C.wspFondo, fontFamily: FUENTE}}>
        <div style={{height: 108, background: C.wspOscuro, color: C.blanco, display: 'flex', alignItems: 'center', gap: 12, padding: '44px 14px 0'}}>
          <div style={{width: 40, height: 40, borderRadius: '50%', background: '#cfd8dc', color: C.wspOscuro, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>C</div>
          <div>
            <div style={{fontWeight: 700, fontSize: 17}}>Cliente Demo</div>
            <div style={{fontSize: 12, opacity: 0.8}}>en línea</div>
          </div>
        </div>
        <div style={{padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
          <div style={{alignSelf: 'center', background: '#e1f2fb', fontSize: 12, padding: '4px 10px', borderRadius: 8, color: C.g700, marginBottom: 14}}>HOY</div>
          <div style={{width: 280, background: '#dcf8c6', borderRadius: 12, padding: 8, boxShadow: '0 1px 1px rgba(0,0,0,.15)', transform: `scale(${burbuja})`, transformOrigin: 'bottom right'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(0,0,0,.05)', borderRadius: 8, padding: 10}}>
              <div style={{width: 38, height: 46, background: C.rojo, borderRadius: 4, color: C.blanco, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4}}>PDF</div>
              <div style={{fontSize: 13, fontWeight: 600, color: C.negro, lineHeight: 1.25}}>{ARCHIVO}</div>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 11, color: C.g500, marginTop: 6, padding: '0 4px'}}>
              <span>3 páginas · PDF · 312 kB</span>
              <span>10:42 a. m. <b style={{color: leido ? '#34b7f1' : C.g500}}>✓✓</b></span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (enLista) {
    const chats = ['Cliente Demo', 'Jefe Demo', 'Bodega DistriElectronic', 'Técnicos Barranquilla'];
    return (
      <div style={{width: 390, height: 844, background: C.blanco, fontFamily: FUENTE}}>
        <div style={{height: 108, background: C.wspOscuro, color: C.blanco, display: 'flex', alignItems: 'flex-end', padding: '0 18px 16px', fontSize: 19, fontWeight: 700}}>Enviar a…</div>
        {chats.map((c, i) => (
          <div key={c} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', background: i === 0 && elegido ? '#e7f6ee' : C.blanco}}>
            <div style={{width: 46, height: 46, borderRadius: '50%', background: i === 0 && elegido ? C.wsp : '#cfd8dc', color: C.blanco, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>
              {i === 0 && elegido ? '✓' : c[0]}
            </div>
            <div style={{fontSize: 16, fontWeight: 600}}>{c}</div>
          </div>
        ))}
        {elegido ? (
          <div style={{position: 'absolute', right: 22, bottom: 40, width: 60, height: 60, borderRadius: '50%', background: C.wsp, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.blanco, fontSize: 26, transform: `scale(${f >= 258 ? 0.9 : 1})`}}>➤</div>
        ) : null}
      </div>
    );
  }

  return (
    <div style={{width: 390, height: 844, background: '#525659', fontFamily: FUENTE, position: 'relative'}}>
      <div style={{height: 100, background: C.negro, color: C.blanco, display: 'flex', alignItems: 'flex-end', padding: '0 14px 14px', fontSize: 13, fontWeight: 600}}>{ARCHIVO}</div>
      <div style={{width: 330, height: 467, background: C.blanco, margin: '30px auto', transformOrigin: 'top left', overflow: 'hidden'}}>
        <div style={{transform: 'scale(0.5546)', transformOrigin: 'top left'}}><HojaPDF f={400} /></div>
      </div>
      {/* hoja «Compartir» del sistema */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 330, background: C.blanco, borderRadius: '22px 22px 0 0', transform: `translateY(${(1 - hoja) * 340}px)`, padding: 20}}>
        <div style={{width: 40, height: 5, borderRadius: 99, background: C.g300, margin: '0 auto 16px'}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22}}>
          <div style={{width: 40, height: 48, background: C.rojo, borderRadius: 4, color: C.blanco, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 4}}>PDF</div>
          <div style={{fontSize: 13, fontWeight: 600}}>{ARCHIVO}</div>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          {[['WhatsApp', C.wsp, 'whatsapp'], ['Correo', '#ea4335', 'archivo'], ['Drive', '#1a73e8', 'nube'], ['Guardar', C.g500, 'descargar']].map(([n, col, ic], i) => (
            <div key={n} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600}}>
              <div style={{width: 62, height: 62, borderRadius: 18, background: col, color: C.blanco, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${i === 0 && toqueWsp ? 0.88 : 1})`, boxShadow: i === 0 && f >= 185 ? `0 0 0 ${6}px ${C.wsp}55` : 'none'}}>
                <Icono nombre={ic} size={30} />
              </div>
              {n}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 63–75 s · El PDF sale sobre la plantilla y se envía por WhatsApp */
export const Compartir: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {vertical, u} = useLayout();
  const sHoja = spring({frame: f, fps, config: {damping: 16}});
  const sCel = spring({frame: f - 130, fps, config: {damping: 15}});
  const escHoja = (vertical ? 1.18 : 0.72) * u;
  const altoCel = (vertical ? 1040 : 900) * u;

  return (
    <AbsoluteFill>
      <Fondo />
      <AbsoluteFill style={{fontFamily: FUENTE, padding: vertical ? `${130 * u}px ${70 * u}px` : `${70 * u}px ${110 * u}px`}}>
        <Titular kicker="Entrega" texto="PDF original y por *WhatsApp* en dos toques" tam={(vertical ? 84 : 66) * u} style={{maxWidth: vertical ? undefined : 1000 * u}} />
        <div
          style={{
            position: 'absolute', left: vertical ? 90 * u : 140 * u, top: vertical ? 540 * u : 380 * u, width: 595, transformOrigin: 'top left',
            transform: `scale(${escHoja * (1 - sCel * 0.12)}) translateY(${(1 - sHoja) * 400}px) rotate(${-3 + sCel * -3}deg)`, opacity: Math.min(1, sHoja * 1.4),
          }}
        >
          <HojaPDF f={f} />
        </div>
        <div style={{position: 'absolute', left: vertical ? 520 * u : 1260 * u, top: vertical ? 760 * u : 120 * u, transform: `translateY(${(1 - sCel) * 900 * u}px) rotate(${4 - sCel * 2}deg)`}}>
          <Celular alto={altoCel}>
            {/* REC-04: el clip arranca cuando el celular ya está en pantalla */}
            <Grabacion archivo="rec-04-celular-whatsapp.mp4" ancho={390} alto={844} empiezaEn={130}>
              <PantallaCompartir f={f} />
            </Grabacion>
          </Celular>
        </div>
        <div style={{position: 'absolute', left: vertical ? 70 * u : 110 * u, bottom: (vertical ? 50 : 60) * u, fontSize: 30 * u, color: 'rgba(255,255,255,.75)', opacity: aparecer(f, 280)}}>
          Web Share API · respaldo con descarga + wa.me
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
