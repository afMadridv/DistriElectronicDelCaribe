import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FUENTE} from '../theme';

/* Título con entrada palabra por palabra. Las palabras entre *asteriscos*
   salen en amarillo. */
export const Titular: React.FC<{
  kicker?: string; texto: string; tam: number; inicio?: number; align?: 'left' | 'center'; color?: string; style?: React.CSSProperties;
}> = ({kicker, texto, tam, inicio = 0, align = 'left', color = C.blanco, style}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const palabras = texto.split(' ');
  return (
    <div style={{fontFamily: FUENTE, textAlign: align, ...style}}>
      {kicker ? (
        <div
          style={{
            display: 'inline-block', fontSize: tam * 0.3, fontWeight: 700, letterSpacing: tam * 0.012, textTransform: 'uppercase',
            color: C.amarillo, marginBottom: tam * 0.25,
            opacity: spring({frame: f - inicio, fps, config: {damping: 200}}),
          }}
        >
          {kicker}
        </div>
      ) : null}
      <div style={{fontSize: tam, fontWeight: 800, lineHeight: 1.05, letterSpacing: -tam * 0.025, color}}>
        {palabras.map((p, i) => {
          const s = spring({frame: f - inicio - 4 - i * 3, fps, config: {damping: 14, stiffness: 140, mass: 0.6}});
          const m = p.match(/^\*(.+)\*([.,:;!?]*)$/);   // *palabra* o *palabra*,
          const resaltada = !!m;
          return (
            <span key={i} style={{display: 'inline-block', marginRight: tam * 0.24, opacity: Math.min(1, s * 1.4), transform: `translateY(${(1 - s) * tam * 0.6}px)`, color: resaltada ? C.amarillo : undefined}}>
              {m ? <>{m[1]}<span style={{color: color}}>{m[2]}</span></> : p}
            </span>
          );
        })}
      </div>
    </div>
  );
};
