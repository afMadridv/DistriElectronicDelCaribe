import {Easing, interpolate, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';

/* Misma tipografía y colores del portal (portal/css/styles.css) */
export const {fontFamily: FUENTE} = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

export const C = {
  amarillo: '#FFC400',
  amarilloOscuro: '#E6B000',
  amarilloSuave: '#FFF7DC',
  negro: '#141414',
  fondo: '#0b0b0b',
  g900: '#1f1f1f',
  g700: '#444444',
  g500: '#767676',
  g300: '#d9d9d9',
  g100: '#f4f4f2',
  blanco: '#ffffff',
  rojo: '#d33a2c',
  verde: '#2e8b57',
  azulColab: '#2563eb',
  tinta: '#0d0d59',      // azul tipo esfero del PDF
  cian: '#29b8f0',       // relleno de casillas del PDF
  wsp: '#25D366',
  wspOscuro: '#075E54',
  wspFondo: '#ECE5DD',
};

/* Escala común: ambos formatos tienen 1080 px en su lado corto */
export const useLayout = () => {
  const {width, height} = useVideoConfig();
  const vertical = height > width;
  const u = Math.min(width, height) / 1080;
  return {vertical, width, height, u};
};

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* 0 → 1 entre `inicio` y `inicio + dur` con salida suave */
export const aparecer = (frame: number, inicio: number, dur = 18) =>
  interpolate(frame, [inicio, inicio + dur], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});

/* 1 → 0 al final de la escena */
export const desaparecer = (frame: number, fin: number, dur = 15) =>
  interpolate(frame, [fin - dur, fin], [1, 0], {...CLAMP, easing: Easing.in(Easing.cubic)});

export const rango = (frame: number, entrada: number[], salida: number[], suave = true) =>
  interpolate(frame, entrada, salida, {...CLAMP, easing: suave ? Easing.inOut(Easing.cubic) : undefined});

/* Texto que se escribe letra por letra */
export const escribir = (texto: string, frame: number, inicio: number, letrasPorSegundo = 22, fps = 30) => {
  const n = Math.floor(Math.max(0, frame - inicio) * (letrasPorSegundo / fps));
  return texto.slice(0, n);
};

/* Cursor de texto que parpadea mientras se escribe */
export const parpadeo = (frame: number) => (Math.floor(frame / 15) % 2 === 0 ? 1 : 0);
