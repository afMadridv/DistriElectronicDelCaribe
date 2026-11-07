# Video de portafolio — Portal DistriElectronic

Reel de unos 78 s hecho por código con [Remotion](https://www.remotion.dev) (React).
Lo mismo sale en dos formatos:

| Composición | Tamaño | Para |
|---|---|---|
| `Reel` | 1080 × 1920 (9:16) | Instagram Reels, TikTok, YouTube Shorts, estados |
| `Horizontal` | 1920 × 1080 (16:9) | YouTube, LinkedIn, portafolio web |

## Uso

Requiere Node 18 o más reciente. **Instálalo en un disco interno** (por ejemplo `C:\proyectos\video`), no en la USB: `node_modules` pesa ~300 MB.

```
npm install
npm run dev                 # Remotion Studio: ver y ajustar en el navegador
npm run render              # out/reel-9x16.mp4 y out/horizontal-16x9.mp4
npm run portada             # miniaturas PNG
```

La primera vez, Remotion descarga su propio Chrome sin interfaz para renderizar.

## Escenas (30 fps)

Guion completo segundo a segundo y guía de grabación: **[GUION.md](GUION.md)**.

| # | Archivo | Duración | Qué muestra | UI real |
|---|---|---|---|---|
| 1 | `scenes/Gancho.tsx` | 5 s | Hojas de papel cayendo: «¿Todavía llenas los reportes a mano?» | — |
| 2 | `scenes/Intro.tsx` | 5 s | Marca «D», «Portal de Formatos», tres golpes de texto | — |
| 3 | `scenes/Formatos.tsx` | 6 s | Los 5 formatos reales (ACT, OTT, PLE, AA, CCTV) | — |
| 4 | `scenes/Llenar.tsx` | 14 s | Llenar un formato: datos, actividades, fotos, firma, Guardar | REC-01 celular, REC-02 PC |
| 5 | `scenes/PDF.tsx` | 11 s | Vista previa, hoja que se rellena, registro fotográfico, contadores | REC-03 PC |
| 6 | `scenes/Compartir.tsx` | 11 s | PDF → Compartir → WhatsApp → chat | REC-04 celular |
| 7 | `scenes/Historial.tsx` | 10 s | Buscar, nombre y fechas, ZIP, importar | REC-05 PC |
| 8 | `scenes/Dispositivos.tsx` | 10 s | PC, tablet y celular con avisos en vivo | — |
| 9 | `scenes/Colaboracion.tsx` | 9 s | Edición en conjunto y llamada | (REC-06 opcional) |
| 10 | `scenes/Cierre.tsx` | 7 s | Stack, marca y «Desarrollado por Andrés Madrid» | — |

Entre escenas hay 9 transiciones de 20 frames (`@remotion/transitions`), por eso el total es 2460 frames ≈ 82 s.

**Grabaciones reales:** van en `public/grabaciones/` con los nombres de GUION.md. Mientras no estén, cada escena muestra su maqueta animada (`components/Grabacion.tsx`), así que el video siempre se puede renderizar. `scenes/Formulario.tsx` solo aporta la maqueta del escritorio.

## Cómo está armado

- `src/Root.tsx` registra las dos composiciones con el mismo componente `Video`.
- `src/Video.tsx` encadena las escenas con `TransitionSeries`; ahí se cambian duraciones y transiciones.
- `src/theme.ts`: colores y tipografía Inter del portal, `useLayout()` (vertical u horizontal y escala `u`) y ayudas de animación (`aparecer`, `rango`, `escribir`).
- `src/components/`: marcos de dispositivo (`Portatil`, `Celular`, `Tableta`, que escalan una pantalla interna de tamaño fijo), piezas de la interfaz real (`BarraLateral`, `Campo`, `Boton`, `Aviso`, `TarjetaHistorial`, `Puntero`), `Titular` y `Fondo`.
- Cada escena se reacomoda sola según el formato (`vertical ? … : …`).

## Personalizar

- **Música:** pon un archivo en `public/` y descomenta `<Audio>` al final de `src/Video.tsx`.
- **Textos y datos:** los nombres («Técnico Demo», «Cliente Demo S.A.S.») y el calendario son de demostración; no hay datos de clientes reales.
- **Duración:** cambia `dur` de cada escena en `src/Video.tsx`.
- **Logo:** `public/logo.png` (copia de `portal/img/logo.png`).
