# Guion técnico — Video del Portal DistriElectronic

Duración: **82 s** (2460 frames a 30 fps). Dos salidas del mismo proyecto Remotion:
**Reel 9:16** (1080 × 1920) y **Horizontal 16:9** (1920 × 1080).

## 1. Análisis del producto

**Qué es.** Portal web instalable (PWA) donde los técnicos de DistriElectronic del Caribe llenan desde el celular los 5 formatos de servicio de la empresa. El PDF sale sobre la **plantilla original**: el diseño no cambia, solo se escriben los datos encima.

**Propuesta de valor.**
1. **Del campo al PDF en minutos:** el técnico llena el formato, toma las fotos y firma con el dedo, todo en sitio.
2. **El PDF de siempre:** sale con la tinta azul sobre la plantilla, las casillas marcadas en cian, las fotos numeradas (6 por hoja) y las hojas de continuación con su número.
3. **Nada se pierde:** historial con búsqueda, nombre y fechas editables, respaldo en ZIP. Cada PDF guarda sus datos adentro, así que se puede volver a importar y editar.
4. **Equipo conectado:** avisos al instante (también push con la app cerrada), edición del mismo formato entre dos personas y llamadas de voz sin salir del portal.
5. **Entrega inmediata:** Descargar PDF o enviarlo por WhatsApp en dos toques.

**Interfaz.** Barra lateral negra (`#141414`), amarillo de marca (`#FFC400`), tipografía Inter y tarjetas blancas.
- **Celular:** barra superior con la campanita y botones de acción en 2 × 2.
- **PC:** barra lateral, formulario y vista previa lado a lado.

**Público del video.** Reclutadores y clientes que ven un portafolio: tienen que entender el problema en 5 s y ver UI real que funciona.

## 2. Concepto

**«Del papel al PDF, sin papel.»** El video arranca con hojas cayendo y una pregunta, y se resuelve con la app real.

Hay dos capas que se alternan:
- **Motion graphics:** títulos palabra por palabra, contadores, avisos flotantes, llamadas en píldora y mockups de dispositivos.
- **UI walkthrough:** las grabaciones reales (REC-01 a REC-05) van dentro de los marcos de PC y celular. Si una grabación todavía no existe, el video usa una maqueta animada de la misma pantalla, así que siempre se puede renderizar.

**Reglas de adaptación.**
- **Vertical:** un dispositivo protagonista, grande y centrado. Título arriba, llamadas alternando a los lados y datos abajo.
- **Horizontal:** dos columnas. La UI a la izquierda (portátil) y la narrativa a la derecha (título + lista), o portátil + celular juntos.
- **Zona segura del vertical:** dejar libres los 130 px de arriba y los 300 px de abajo (ahí van los botones de Reels y TikTok). Los textos clave van entre y = 130 y y = 1620.

## 3. Guion segundo a segundo

Columnas: tiempo · lo que se ve/pasa · **Vertical 9:16** · **Horizontal 16:9** · Archivo.

### Escena 1 — Gancho (0:00–0:05) · `scenes/Gancho.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 0:00–0:01 | 9 hojas de reporte caen girando | Hojas por todo el alto | Hojas repartidas a lo ancho |
| 0:01–0:03 | «¿Todavía llenas los reportes **a mano**?» + «Fotos impresas, firmas en papel, PDF armado a mano.» | Texto 88 px en 3–4 líneas, centrado | Texto 96 px en 1–2 líneas sobre panel oscuro |
| 0:03–0:04 | Tachón amarillo sobre «a mano?» | igual | igual |
| 0:04–0:05 | Círculo amarillo cubre la pantalla (transición) | igual | igual |

### Escena 2 — Marca (0:04–0:09) · `scenes/Intro.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 0:04–0:05 | La «D» amarilla gira y crece con brillo | Centro | Centro |
| 0:05–0:06 | «DistriElectronic / del Caribe», «Portal de Formatos» se escribe solo | 128 px | 150 px |
| 0:06–0:09 | La marca sube; entran «Formatos de servicio.» «Sin papel.» «**En tiempo real.**» alternando por los lados | 104 px, mitad de pantalla | 112 px, mitad inferior |

### Escena 3 — Los 5 formatos (0:08–0:14) · `scenes/Formatos.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 0:08–0:09 | «5 formatos de servicio, **un solo portal**» | Título 92 px arriba | Título 86 px arriba |
| 0:09–0:11 | Tarjetas ACT · OTT · PLE · AA · CCTV entran con resorte y flotan | Columna de 5 tarjetas anchas (ícono + nombre + prefijo) | Fila de 5 tarjetas altas |
| 0:11–0:14 | «Se llenan desde el celular y el PDF sale **sobre la plantilla original**» | Abajo, alineado a la izquierda | Abajo, centrado |

### Escena 4 — Llenar un formato · UI REAL (0:14–0:28) · `scenes/Llenar.tsx`
| t | Acción (REC-01 / maqueta) | Vertical | Horizontal |
|---|---|---|---|
| 0:14 | Entra el celular desde abajo; en horizontal también el portátil | Celular de 1240 px de alto, centrado; título «Desde el **celular**, en sitio» | Portátil 1080 px a la izquierda (REC-02) + celular 860 px a la derecha (REC-01); título «En sitio desde el **celular** o en la **oficina**» |
| 0:14–0:15 | «Generar Formato» → toque en «Formato de Actividades» | Píldora «5 formatos reales» a la izquierda | Píldoras en fila abajo |
| 0:15–0:19 | Se escriben Empresa, Ciudad y Fecha | — | El portátil muestra el mismo formato en PC |
| 0:19–0:22 | Se agregan 3 actividades (numeración automática) | — | — |
| 0:22–0:24 | Fotos: 4 miniaturas con «Figura N.» | Píldora «Fotos numeradas» a la derecha | Píldora en la fila |
| 0:24–0:26 | Firma con el dedo (trazo animado) | Píldora «Firma con el dedo» | — |
| 0:26–0:28 | Botones 2 × 2; toque en **Guardar** → «Formato ACT-20261017-0001 guardado» | Píldora «Guarda y sigue después» | Aviso flotante «Guardado en el historial» arriba a la derecha |

### Escena 5 — El PDF · UI REAL (0:27–0:38) · `scenes/PDF.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 0:27 | «El **PDF** de siempre, sin tocar el diseño» | Título arriba | Título arriba a la izquierda |
| 0:28–0:31 | Vista previa en el portátil (REC-03): botón «Vista previa» → PDF a la derecha | Portátil 800 px debajo del título | Portátil 820 px a la derecha |
| 0:28–0:33 | La hoja A4 se llena: líneas que se dibujan, tinta azul, casilla cian en «CORRECTIVO», dos firmas | Hoja al 60 % bajo el portátil | Hoja al 82 % a la izquierda |
| 0:30–0:33 | Contadores: 6 fotos por hoja · 16 filas que crecen · 5 plantillas · 1 PDF con sus datos adentro | Cuadrícula 2 × 2 abajo | 2 × 2 bajo el portátil |
| 0:32–0:38 | Abanico: sale la hoja «REGISTRO FOTOGRÁFICO» con 6 fotos que entran de a una, cada una con «Figura N.» | igual | igual |

### Escena 6 — Enviar por WhatsApp · UI REAL (0:37–0:48) · `scenes/Compartir.tsx`
| t | Acción (REC-04 / maqueta) | Vertical | Horizontal |
|---|---|---|---|
| 0:37 | «PDF original y por **WhatsApp** en dos toques» | Título arriba | Título arriba a la izquierda |
| 0:37–0:41 | La hoja del formato se rellena sola | Hoja grande a la izquierda | Hoja a la izquierda |
| 0:42 | Sube el celular con el PDF abierto | Celular de 1040 px abajo a la derecha, montado sobre la hoja | Celular 900 px a la derecha |
| 0:42–0:44 | Hoja «Compartir» → toque en WhatsApp | — | — |
| 0:44–0:46 | «Enviar a…» → se elige «Cliente Demo» → enviar | — | — |
| 0:46–0:48 | Chat: burbuja con el PDF, ✓✓ azul; pie «Web Share API · respaldo con descarga + wa.me» | Pie abajo | Pie abajo a la izquierda |

### Escena 7 — Historial y respaldo · UI REAL (0:47–0:57) · `scenes/Historial.tsx`
| t | Acción (REC-05 / maqueta) | Vertical | Horizontal |
|---|---|---|---|
| 0:47 | Entra el portátil | Título arriba + portátil 980 px + lista abajo | Portátil 1100 px a la izquierda (gira en 3D al entrar) + título y lista a la derecha |
| 0:48–0:50 | Se escribe «UPS» en el buscador; la lista se filtra | «Busca al instante» | igual |
| 0:51–0:53 | Lápiz → «Nombre y fechas»: se escribe el nombre del archivo → Guardar | «Nombre y fechas» | igual |
| 0:54–0:57 | «Descargar todos» → «ZIP listo con 12 formatos» | «Respaldo en ZIP», «Importar y editar» | igual |

### Escena 8 — Avisos en todos los equipos (0:57–1:07) · `scenes/Dispositivos.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 0:57 | Portátil, tablet y celular entran desde tres lados y flotan | Portátil arriba, tablet abajo a la izquierda, celular abajo a la derecha | Portátil al centro, tablet a la izquierda, celular a la derecha |
| 0:58–1:03 | En el celular llegan avisos reales: «entró al portal», «empezó un formato nuevo», «está editando», «completó y firmó» | — | — |
| 0:58–1:02 | En el portátil se encienden las preferencias «Qué me llega»; en la tablet, el historial | — | — |
| 1:05–1:07 | Tarjeta grande «Push con la app cerrada» | Abajo | Arriba a la derecha |

### Escena 9 — Trabajo en equipo (1:06–1:15) · `scenes/Colaboracion.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 1:06–1:09 | Formulario compartido: «Jefe Demo está editando contigo»; él escribe en azul y tú en amarillo | Tarjeta arriba (escala 1,15) | Tarjeta a la izquierda |
| 1:11–1:13 | «Llamada entrante · Jefe Demo» con pulso → Contestar | Tarjeta de llamada abajo | Tarjeta de llamada a la derecha |
| 1:13–1:15 | «En llamada · 00:0X»; pie «Supabase Realtime (WebSockets) · WebRTC» | igual | igual |

### Escena 10 — Cierre y llamado a la acción (1:15–1:22) · `scenes/Cierre.tsx`
| t | Acción | Vertical | Horizontal |
|---|---|---|---|
| 1:15–1:17 | Stack en píldoras: JavaScript, Supabase, PostgreSQL + RLS, Realtime, Edge Functions, Web Push, WebRTC, pdf-lib, PWA, Vercel | 3–4 filas | 2 filas |
| 1:17–1:19 | Marca «D» + «Portal DistriElectronic · Formatos de servicio en la nube» | Apilado | En fila |
| 1:19–1:22 | «Desarrollado por **Andrés Madrid**» + botón «andresmadrid.vercel.app»; fundido a negro | Centrado | Centrado |

**Transiciones** (20 frames, `@remotion/transitions`): fade · slide abajo · wipe izquierda · slide derecha · slide abajo · wipe diagonal · slide derecha · fade · fade.
**Audio sugerido:** pista electrónica de 100–120 BPM; cada golpe de texto cae en un tiempo fuerte. Efectos suaves en toques, avisos y en el «✓✓».

## 4. Guía de grabación (UI real)

### Preparación (una vez)
1. Usa el **modo demo** (sin datos de clientes) o una cuenta de prueba con **datos ficticios**: cliente «Cliente Demo S.A.S.», técnico «Técnico Demo» y jefe «Jefe Demo».
2. Antes de grabar, deja en el historial 8–12 formatos de los 5 tipos (al menos 2 de UPS, para que el filtro «UPS» muestre resultados).
3. Prepara la imagen de una firma y 4–6 fotos de equipos (cámaras, DVR, UPS, tableros) sin rostros ni placas.
4. Celular: activa «No molestar», ponlo en modo avión con Wi-Fi, con la batería y la hora limpias (10:42), brillo al máximo y tema claro.
5. PC: navegador sin extensiones visibles, zoom al 100 %, barra de favoritos oculta y cursor normal (Remotion no agrega cursor sobre las grabaciones).
6. Ritmo: haz cada acción 30 % más lento que lo normal y deja **1 s quieto** al inicio y al final de cada clip.

### Medidas
| Dispositivo | Cómo | Resolución | Encaja en |
|---|---|---|---|
| Celular | Grabador de pantalla del sistema (Android o iOS), vertical | 1080 × 2340 o similar (se recorta a 390 × 844 con `objectFit: cover`) | Marco `Celular` |
| PC | OBS o el grabador de Windows, **solo la ventana**; viewport de **1280 × 800** (DevTools → Device toolbar → Responsive 1280 × 800, o ventana de ese tamaño) | 1280 × 800 o 2560 × 1600 | Marco `Portatil` (pantalla 16:10) |
| Formato | MP4 H.264, 30 fps, sin audio | — | — |

### Clips (guardar en `video/public/grabaciones/` con estos nombres exactos)
| Clip | Archivo | Dispositivo | Duración | Qué hacer, en orden |
|---|---|---|---|---|
| REC-01 | `rec-01-celular-llenar.mp4` | Celular | 14 s | 1 s quieto en «Generar Formato» → toca «Formato de Actividades» → escribe Empresa «Cliente Demo S.A.S.», Ciudad, Fecha → baja → agrega 3 actividades → baja → «Evidencia fotográfica»: agrega 4 fotos con su descripción → baja → firma con el dedo → toca **Guardar** → espera el aviso 1 s |
| REC-02 | `rec-02-escritorio-llenar.mp4` | PC | 14 s | Mismo formato en el computador: escribe 4 campos, agrega 3 filas, firma con el mouse y haz clic en **Guardar**. Solo se ve en 16:9 |
| REC-03 | `rec-03-vista-previa.mp4` | PC | 10 s | Formato ya lleno → clic en **Vista previa** → espera a que el PDF cargue a la derecha → baja despacio por la hoja hasta la hoja de fotos («Figura 1…6») |
| REC-04 | `rec-04-celular-whatsapp.mp4` | Celular | 7 s | En el formato guardado toca **WhatsApp** → menú «Compartir» → WhatsApp → elige el chat de prueba → enviar → 1 s en el chat con el PDF. **Usa un chat propio o de prueba**, nunca de un cliente |
| REC-05 | `rec-05-historial.mp4` | PC | 10 s | Historial → escribe «UPS» en el buscador → lápiz de un formato → cambia el nombre → Guardar → **Descargar todos** → acepta → espera el aviso del ZIP |
| REC-06 (opcional) | `rec-06-en-conjunto.mp4` | PC, dos ventanas lado a lado | 8 s | Mismo formato abierto con Jefe Demo y Técnico Demo: escribe en una ventana y se ve en la otra. Hoy la escena usa la maqueta; se agrega con `<Grabacion>` en `Colaboracion.tsx` |

Para que encaje en ambas orientaciones:
- **Celular:** graba en vertical; el mismo clip se usa grande en 9:16 y como segundo dispositivo en 16:9.
- **PC:** graba a 16:10; en 9:16 el portátil va arriba a 800–980 px de ancho. Por eso conviene que el contenido importante quede en el **centro** de la ventana y que la letra no sea pequeña (zoom del navegador 110 % si hace falta).
- **Acercamientos:** si un detalle se ve pequeño, usa `encuadre` en `<Grabacion>` (zoom y paneo por frames).

## 5. Implementación (Remotion, multi-formato)

```
video/
  src/Root.tsx            2 composiciones: «Reel» 1080×1920 y «Horizontal» 1920×1080
  src/Video.tsx           TransitionSeries con las 10 escenas (duraciones arriba)
  src/theme.ts            colores e Inter del portal, useLayout() → {vertical, u}
  src/components/
    Grabacion.tsx         hueco para la UI real: usa public/grabaciones/<archivo> o la maqueta
    Dispositivos.tsx      Portatil (1280×800), Celular (390×844), Tableta (768×1024)
    PortalUI.tsx          BarraLateral, Campo, Boton, Aviso, TarjetaHistorial, Puntero
  src/scenes/             Gancho, Intro, Formatos, Llenar, PDF, Compartir, Historial,
                          Dispositivos, Colaboracion, Cierre
  public/grabaciones/     REC-01 … REC-06 (los pones tú)
```

**Una escena, dos disposiciones.** Cada escena lee `useLayout()`:
```tsx
const {vertical, u} = useLayout();   // u = lado corto / 1080
return vertical
  ? <Columna>{titulo}{celularGrande}{llamadas}</Columna>
  : <Fila>{portatil}{columnaDeTexto}</Fila>;
```

**UI real con respaldo animado:**
```tsx
<Celular alto={(vertical ? 1240 : 860) * u}>
  <Grabacion
    archivo="rec-01-celular-llenar.mp4"
    ancho={390} alto={844}
    desdeSeg={0.5}           // recorta el inicio del clip
    velocidad={1.2}          // acelera esperas
    encuadre={{en: [300, 340], zoom: [1, 1.6], x: [50, 50], y: [50, 80]}}  // acercar la firma
  >
    <PantallaCelularLlenar f={f} />   {/* maqueta si aún no hay grabación */}
  </Grabacion>
</Celular>
```
`Grabacion` usa `getStaticFiles()` para saber si el archivo existe y `<OffthreadVideo>` (exacto fotograma a fotograma al renderizar).

**Comandos** (en un disco interno, no en la USB):
```
npm install
npm run dev          # Studio: elegir «Reel» u «Horizontal»
npm run render       # out/reel-9x16.mp4 y out/horizontal-16x9.mp4
```

**Opciones alternativas:**
- **Editor (CapCut / Premiere / DaVinci):** exportar desde Remotion solo los motion graphics con fondo transparente (`--codec=prores --prores-profile=4444`) y montar encima las grabaciones. Más manual: hay que editar dos líneas de tiempo, una por formato.
- **Remotion Lambda:** para renderizar en la nube si el equipo es lento.
