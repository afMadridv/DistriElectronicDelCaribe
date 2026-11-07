import React from 'react';
import {C} from '../theme';

/* Marcos de dispositivo. El contenido se diseña a un tamaño fijo
   (pantalla "real") y se escala para caber: así la misma interfaz
   sirve en el video vertical y en el horizontal. */

const Escalado: React.FC<{w: number; h: number; escala: number; children: React.ReactNode}> = ({w, h, escala, children}) => (
  <div style={{width: w, height: h, transform: `scale(${escala})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0}}>
    {children}
  </div>
);

/* Computador portátil: pantalla interna 1280 × 800 */
export const Portatil: React.FC<{ancho: number; children: React.ReactNode; style?: React.CSSProperties}> = ({ancho, children, style}) => {
  const borde = ancho * 0.022;
  const pantallaW = ancho - borde * 2;
  const pantallaH = pantallaW * (800 / 1280);
  return (
    <div style={{width: ancho, ...style}}>
      <div
        style={{
          background: '#0e0e0e', borderRadius: ancho * 0.022, padding: borde,
          boxShadow: '0 40px 90px rgba(0,0,0,.55), inset 0 0 0 2px #2a2a2a',
        }}
      >
        <div style={{width: pantallaW, height: pantallaH, position: 'relative', overflow: 'hidden', borderRadius: 6, background: C.g100}}>
          <Escalado w={1280} h={800} escala={pantallaW / 1280}>{children}</Escalado>
        </div>
      </div>
      <div
        style={{
          height: ancho * 0.03, margin: '0 -4%',
          background: 'linear-gradient(#cfcfcf, #8d8d8d)',
          borderRadius: `0 0 ${ancho * 0.03}px ${ancho * 0.03}px`,
          boxShadow: '0 20px 40px rgba(0,0,0,.45)',
        }}
      />
    </div>
  );
};

/* Celular: pantalla interna 390 × 844 */
export const Celular: React.FC<{alto: number; children: React.ReactNode; style?: React.CSSProperties}> = ({alto, children, style}) => {
  const ancho = alto * (390 / 844) + alto * 0.04;
  const borde = alto * 0.02;
  const pantallaH = alto - borde * 2;
  const pantallaW = pantallaH * (390 / 844);
  return (
    <div
      style={{
        width: ancho, height: alto, padding: borde, borderRadius: alto * 0.075,
        background: '#111', boxShadow: '0 40px 90px rgba(0,0,0,.55), inset 0 0 0 3px #333',
        position: 'relative', ...style,
      }}
    >
      <div style={{width: pantallaW, height: pantallaH, margin: '0 auto', position: 'relative', overflow: 'hidden', borderRadius: alto * 0.058, background: C.g100}}>
        <Escalado w={390} h={844} escala={pantallaW / 390}>{children}</Escalado>
        {/* isla de la cámara */}
        <div style={{position: 'absolute', top: pantallaH * 0.014, left: '50%', width: pantallaW * 0.3, height: pantallaH * 0.035, marginLeft: -pantallaW * 0.15, background: '#000', borderRadius: 999}} />
      </div>
    </div>
  );
};

/* Tablet: pantalla interna 768 × 1024 */
export const Tableta: React.FC<{alto: number; children: React.ReactNode; style?: React.CSSProperties}> = ({alto, children, style}) => {
  const borde = alto * 0.03;
  const pantallaH = alto - borde * 2;
  const pantallaW = pantallaH * (768 / 1024);
  return (
    <div
      style={{
        width: pantallaW + borde * 2, height: alto, padding: borde, borderRadius: alto * 0.05,
        background: '#161616', boxShadow: '0 40px 90px rgba(0,0,0,.5), inset 0 0 0 3px #303030', ...style,
      }}
    >
      <div style={{width: pantallaW, height: pantallaH, position: 'relative', overflow: 'hidden', borderRadius: alto * 0.02, background: C.g100}}>
        <Escalado w={768} h={1024} escala={pantallaW / 768}>{children}</Escalado>
      </div>
    </div>
  );
};
