import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme';

/* Fondo oscuro con rejilla sutil y dos luces amarillas que se mueven
   despacio: da profundidad sin robar atención. */
export const Fondo: React.FC<{claro?: boolean}> = ({claro = false}) => {
  const f = useCurrentFrame();
  const x1 = 30 + Math.sin(f / 90) * 12;
  const y1 = 25 + Math.cos(f / 110) * 10;
  const x2 = 75 + Math.cos(f / 100) * 10;
  const y2 = 78 + Math.sin(f / 80) * 8;
  const base = claro ? C.g100 : C.fondo;
  const linea = claro ? 'rgba(0,0,0,.045)' : 'rgba(255,255,255,.045)';
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${linea} 1px, transparent 1px), linear-gradient(90deg, ${linea} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          backgroundPosition: `${(f * 0.4) % 64}px ${(f * 0.25) % 64}px`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x1}% ${y1}%, rgba(255,196,0,${claro ? 0.18 : 0.22}) 0%, transparent 38%),
                       radial-gradient(circle at ${x2}% ${y2}%, rgba(255,196,0,${claro ? 0.12 : 0.14}) 0%, transparent 34%)`,
        }}
      />
    </AbsoluteFill>
  );
};
