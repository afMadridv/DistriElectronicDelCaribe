import React from 'react';
import {C, FUENTE} from '../theme';
import {Icono} from './Icono';

/* Piezas de la interfaz real del portal (index.html + styles.css),
   redibujadas para el video. Medidas en px de la pantalla interna. */

export const MarcaD: React.FC<{size: number; style?: React.CSSProperties}> = ({size, style}) => (
  <div
    style={{
      width: size, height: size, borderRadius: size * 0.26, background: C.amarillo, color: C.negro,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: FUENTE, fontWeight: 800, fontSize: size * 0.52, flexShrink: 0, ...style,
    }}
  >
    D
  </div>
);

const NAV = [
  {id: 'generar', texto: 'Generar Formato', icono: 'mas'},
  {id: 'historial', texto: 'Historial / Editar', icono: 'reloj'},
  {id: 'usuarios', texto: 'Usuarios', icono: 'usuarios'},
  {id: 'noti', texto: 'Notificaciones', icono: 'campana'},
];

export const BarraLateral: React.FC<{activo: string; avisos?: number}> = ({activo, avisos = 0}) => (
  <div style={{width: 250, height: '100%', background: C.negro, color: C.blanco, display: 'flex', flexDirection: 'column', fontFamily: FUENTE, flexShrink: 0}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '22px 20px 18px', borderBottom: '1px solid rgba(255,255,255,.08)'}}>
      <MarcaD size={40} />
      <div style={{lineHeight: 1.15}}>
        <div style={{fontSize: 14.5, fontWeight: 700}}>DistriElectronic</div>
        <div style={{fontSize: 12, fontWeight: 600, color: C.amarillo}}>DelCaribe</div>
      </div>
    </div>
    <div style={{padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: 4}}>
      {NAV.map((n) => {
        const on = n.id === activo;
        return (
          <div
            key={n.id}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderRadius: 10, fontSize: 14.5,
              background: on ? C.amarillo : 'transparent', color: on ? C.negro : 'rgba(255,255,255,.72)', fontWeight: on ? 700 : 500,
              position: 'relative',
            }}
          >
            <Icono nombre={n.icono} size={19} />
            {n.texto}
            {n.id === 'noti' && avisos > 0 ? (
              <span style={{position: 'absolute', left: 26, top: 4, background: C.rojo, color: C.blanco, fontSize: 11, fontWeight: 800, borderRadius: 999, padding: '0 6px', lineHeight: '18px', boxShadow: `0 0 0 2px ${C.negro}`}}>
                {avisos}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
    <div style={{marginTop: 'auto', padding: 16, borderTop: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', gap: 10}}>
      <div style={{width: 38, height: 38, borderRadius: '50%', background: C.amarillo, color: C.negro, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>T</div>
      <div style={{lineHeight: 1.2}}>
        <div style={{fontSize: 13.5, fontWeight: 700}}>Técnico Demo</div>
        <div style={{fontSize: 12, color: 'rgba(255,255,255,.55)'}}>Técnico</div>
      </div>
    </div>
  </div>
);

export const Campo: React.FC<{
  etiqueta: string; valor: string; foco?: boolean; colorFoco?: string; cursor?: boolean; alto?: number; quien?: string;
}> = ({etiqueta, valor, foco = false, colorFoco = C.amarillo, cursor = false, alto = 42, quien}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14, fontFamily: FUENTE, position: 'relative'}}>
    <span style={{fontSize: 13, fontWeight: 600, color: C.g700}}>{etiqueta}</span>
    <div
      style={{
        minHeight: alto, background: C.blanco, borderRadius: 10, padding: '10px 14px', fontSize: 15, color: C.negro,
        border: `1.5px solid ${foco ? colorFoco : C.g300}`,
        boxShadow: foco ? `0 0 0 3px ${colorFoco}40` : 'none', whiteSpace: 'pre-wrap',
      }}
    >
      {valor}
      {cursor ? <span style={{display: 'inline-block', width: 2, height: 17, background: C.negro, marginLeft: 1, verticalAlign: -3}} /> : null}
    </div>
    {quien ? (
      <span style={{position: 'absolute', right: 8, top: -2, background: colorFoco, color: C.blanco, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6}}>
        {quien}
      </span>
    ) : null}
  </div>
);

export const Boton: React.FC<{
  texto?: string; icono?: string; tipo?: 'primario' | 'fantasma' | 'wsp'; presionado?: boolean; style?: React.CSSProperties;
}> = ({texto, icono, tipo = 'fantasma', presionado = false, style}) => {
  const fondos = {primario: C.amarillo, fantasma: C.blanco, wsp: C.wsp};
  const colores = {primario: C.negro, fantasma: C.g700, wsp: '#053b1f'};
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: FUENTE, fontWeight: 600, fontSize: 15,
        padding: texto ? '11px 20px' : '11px 13px', borderRadius: 10, background: fondos[tipo], color: colores[tipo],
        border: tipo === 'fantasma' ? `1px solid ${C.g300}` : 'none',
        transform: `scale(${presionado ? 0.94 : 1})`,
        boxShadow: presionado ? `0 0 0 6px ${tipo === 'wsp' ? C.wsp : C.amarillo}55` : 'none', ...style,
      }}
    >
      {icono ? <Icono nombre={icono} size={18} /> : null}
      {texto}
    </div>
  );
};

/* Banner de aviso como los del portal (.aviso) */
export const Aviso: React.FC<{titulo: string; cuerpo: string; icono?: string; escala?: number; style?: React.CSSProperties; accion?: string}> = ({
  titulo, cuerpo, icono = 'campana', escala = 1, style, accion,
}) => (
  <div
    style={{
      display: 'flex', alignItems: 'center', gap: 12 * escala, padding: `${12 * escala}px ${14 * escala}px`,
      background: C.blanco, borderRadius: 12 * escala, borderLeft: `${4 * escala}px solid ${C.amarillo}`,
      boxShadow: '0 12px 40px rgba(0,0,0,.28)', fontFamily: FUENTE, color: C.negro, ...style,
    }}
  >
    <div style={{width: 36 * escala, height: 36 * escala, borderRadius: 10 * escala, background: C.amarilloSuave, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Icono nombre={icono} size={18 * escala} />
    </div>
    <div style={{minWidth: 0, lineHeight: 1.3, flex: 1}}>
      <div style={{fontSize: 14 * escala, fontWeight: 700}}>{titulo}</div>
      <div style={{fontSize: 12.5 * escala, color: C.g700, marginTop: 2 * escala}}>{cuerpo}</div>
    </div>
    {accion ? (
      <div style={{background: C.negro, color: C.amarillo, fontSize: 13 * escala, fontWeight: 700, padding: `${8 * escala}px ${12 * escala}px`, borderRadius: 8 * escala}}>{accion}</div>
    ) : null}
  </div>
);

export const TarjetaHistorial: React.FC<{titulo: string; sub: string; mod: string; numero: string; icono?: string; style?: React.CSSProperties}> = ({
  titulo, sub, mod, numero, icono = 'clipboard', style,
}) => (
  <div style={{background: C.blanco, borderRadius: 12, padding: '16px 20px', boxShadow: '0 4px 18px rgba(0,0,0,.08)', display: 'flex', alignItems: 'center', gap: 16, fontFamily: FUENTE, ...style}}>
    <div style={{width: 44, height: 44, borderRadius: 11, background: C.amarilloSuave, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Icono nombre={icono} size={20} />
    </div>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{titulo}</div>
      <div style={{fontSize: 12.5, color: C.g500}}>{sub}</div>
      <div style={{fontSize: 12.5, color: C.g700, marginTop: 2}}>{mod}</div>
    </div>
    <span style={{fontSize: 12, fontWeight: 700, color: C.g500, background: C.g100, borderRadius: 6, padding: '3px 8px', whiteSpace: 'nowrap'}}>{numero}</span>
  </div>
);

/* Puntero del mouse con onda al hacer clic */
export const Puntero: React.FC<{x: number; y: number; clic?: number; escala?: number}> = ({x, y, clic = 0, escala = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, zIndex: 50, pointerEvents: 'none'}}>
    {clic > 0 && clic < 1 ? (
      <div
        style={{
          position: 'absolute', left: -30 * escala * clic, top: -30 * escala * clic, width: 60 * escala * clic, height: 60 * escala * clic,
          borderRadius: '50%', border: `${3 * escala}px solid ${C.amarillo}`, opacity: 1 - clic,
        }}
      />
    ) : null}
    <svg width={28 * escala} height={28 * escala} viewBox="0 0 24 24" style={{filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.4))'}}>
      <path d="M4 2l16 10-7 1.5L9.5 21z" fill={C.blanco} stroke={C.negro} strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  </div>
);
