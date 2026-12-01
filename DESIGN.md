---
name: Maxi Portfolio
description: Página personal de servicios digitales en español, con una paleta cálida y composición editorial.
colors:
  crema: "#f7efdc"
  papel: "#fcf7ea"
  marron: "#2e2117"
  marron-suave: "rgba(46, 33, 23, 0.76)"
  marron-tenue: "rgba(46, 33, 23, 0.58)"
  linea: "rgba(46, 33, 23, 0.18)"
  crema-tenue: "rgba(247, 239, 220, 0.76)"
  marron-panel: "#3b2b20"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6vw, 5.2rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.2vw, 3.6rem)"
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 900
    lineHeight: 1.15
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.08rem, 1.7vw, 1.28rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.83rem"
    fontWeight: 700
rounded:
  sm: "10px"
  md: "18px"
  lg: "26px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "22px"
  lg: "30px"
  xl: "40px"
  section: "clamp(78px, 9vw, 132px)"
components:
  button-primary:
    backgroundColor: "{colors.marron}"
    textColor: "{colors.crema}"
    rounded: "{rounded.pill}"
    padding: "14px 25px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.marron}"
  card-service:
    backgroundColor: "{colors.crema}"
    rounded: "{rounded.md}"
    padding: "30px"
---

# Design System: Maxi Portfolio

## Overview

**Creative North Star: "La calidez editorial"**

Una página de servicios personales de tono cercano y profesional. El crema y el marrón sostienen una composición editorial espaciosa: títulos grandes y compactos, texto de lectura cómoda y secciones que alternan superficies claras con una pausa oscura para la presentación personal y el pie.

Las formas redondeadas, los bordes finos y el uso puntual de profundidad suavizan la estructura sin quitarle claridad. El texto de marca es tipográfico y permanece en español. Los detalles de identidad y prueba social se muestran como marcadores explícitos hasta que existan datos confirmados.

**Key Characteristics:**
- Paleta cálida de crema, papel y marrón oscuro.
- Schibsted Grotesk en títulos, navegación y texto.
- Ritmo amplio con tarjetas delimitadas por bordes finos.
- Marcadores visibles para identidad, proyectos y reseñas incompletos.

## Colors

La paleta combina superficies crema ligeramente diferenciadas, texto marrón y transparencias del mismo marrón para jerarquías suaves; la sección personal invierte el contraste.

### Primary
- **Marrón profundo** (`{colors.marron}`): texto principal, botones, líneas gruesas y superficies oscuras de cabecera al desplazarse, presentación personal y pie.

### Neutral
- **Crema cálido** (`{colors.crema}`): fondo general, texto sobre superficies oscuras y contraste del botón principal.
- **Papel marfil** (`{colors.papel}`): fondos alternos, menú móvil desplegado y espacios reservados.
- **Marrón de panel** (`{colors.marron-panel}`): panel de demostración visual dentro de la sección personal.
- **Marrón suavizado** (`{colors.marron-suave}`): texto secundario sobre fondos claros.
- **Marrón tenue** (`{colors.marron-tenue}`): etiquetas y metadatos de menor énfasis.
- **Línea marrón** (`{colors.linea}`): bordes y divisores sobre fondos claros.
- **Crema translúcido** (`{colors.crema-tenue}`): texto secundario sobre superficies marrones.

**The Warm Contrast Rule.** Sobre superficies claras, usa el marrón profundo para texto principal y sus variantes translúcidas para jerarquía. En superficies oscuras, usa crema para el texto y crema translúcido para el secundario.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif fallback)
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif fallback)

**Character:** Una sans geométrica y compacta da presencia a titulares contundentes; el cuerpo conserva una lectura sencilla y conversacional. Los titulares usan pesos altos y tracking negativo, mientras que el texto corriente deja respirar las líneas.

### Hierarchy
- **Display** (900, adaptable de `3rem` a `5.2rem`, line-height `1.02`, letter-spacing `-0.04em`): pregunta principal; en móvil reduce su rango hasta `2.8rem`.
- **Headline** (900, `clamp(2.2rem, 4.2vw, 3.6rem)`, line-height `1.04`, letter-spacing `-0.035em`): títulos de sección.
- **Title** (850–900, `1.15rem`–`1.45rem`): títulos de tarjetas, pasos y servicios.
- **Body** (400, `clamp(1.08rem, 1.7vw, 1.28rem)` en la introducción, line-height `1.55`–`1.75`): explicación y descripción, con anchos limitados entre `55ch` y `62ch` en los bloques principales.
- **Label** (600–900, `0.8rem`–`1rem`): navegación, metadatos y referencias cortas; el contador de pasos usa tracking positivo.

**The Compact Headline Rule.** Mantén los titulares grandes, de peso alto y con tracking ligeramente negativo; limita su ancho por caracteres para conservar el corte editorial observado.

## Layout

El contenido usa un contenedor centrado de hasta `1440px`, con margen lateral de `20px` en escritorio; en tablet pasa a `64px` de margen cuando cabe y en móviles conserva `20px`, reducidos a `16px` bajo `520px`. La cabecera es sticky y cambia de crema a marrón después de `8px` de desplazamiento.

El primer bloque es una grilla de dos columnas, texto y retrato reservado, que se apila bajo `760px`. Servicios, reseñas, proceso, presentación, proyectos y contacto mantienen espacios verticales amplios; las grillas pasan progresivamente de tres o cuatro columnas a dos y luego a una. Los cortes observados son `1100px`, `760px` y `520px`. El espacio de sección usa `clamp(78px, 9vw, 132px)`; las tarjetas y grupos internos mantienen separaciones de aproximadamente `14px` a `56px` según su función.

**The Stack-At-Mobile Rule.** Conserva el orden de lectura al apilar las columnas en pantallas estrechas; tarjetas de servicio, proceso y proyectos pasan a una columna en el corte móvil más pequeño.

## Elevation & Depth

La profundidad combina superficies tonales con sombras discretas en elementos interactivos. La mayor parte de las tarjetas usa borde y cambio de fondo; el menú móvil recibe una sombra difusa y las imágenes de proyecto una sombra al pasar el cursor. La sección oscura añade separación por contraste, sin depender de sombras.

### Shadow Vocabulary
- **Menú flotante** (`0 18px 38px -24px rgba(46, 33, 23, 0.4)`): separa el panel móvil del contenido que queda detrás.
- **Proyecto al pasar el cursor** (`0 22px 38px -30px rgba(46, 33, 23, 0.65)`): acompaña la elevación breve de la imagen de proyecto.
- **Resalte trasero del retrato** (`inset: 13px -13px -13px 13px`): marco desplazado dibujado con borde, sin relleno ni sombra.

## Shapes

La geometría mezcla botones completamente ovalados con tarjetas y paneles de esquinas suaves. Servicios, reseñas visuales y demostraciones usan esquinas de `18px`; el espacio reservado al retrato usa `26px`, y el bloque simulado dentro de la demostración usa `10px`. Bordes de un píxel definen contornos y separadores; el proceso usa una regla superior de `4px`. El retrato tiene un segundo contorno desplazado como detalle de marco.

## Components

### Buttons
- **Shape:** píldora completa (`999px`).
- **Primary:** marrón profundo con texto crema, borde de un píxel, altura mínima `50px` y padding `14px 25px`; la variante compacta usa `42px` de altura mínima y `10px 20px`.
- **Hover / Focus:** al pasar, sube `2px` y se vuelve transparente con texto marrón; el foco visible usa contorno de `2px` y separación de `4px`.
- **Call to action en tarjeta:** conserva la píldora, con altura mínima de `46px`.

### Cards / Containers
- **Corner Style:** suaves (`18px` en tarjetas de servicio y demostraciones; `26px` en el retrato).
- **Background:** alterna crema y papel; la sección personal usa marrón y una superficie de panel ligeramente más clara.
- **Shadow Strategy:** borde fino en reposo; profundidad en el menú móvil y elevación al pasar sobre proyectos.
- **Border:** un píxel con marrón translúcido; el resumen de testimonios y el proceso se apoyan en reglas divisorias.
- **Internal Padding:** tarjetas de servicio `30px` en escritorio, `24px` en tablet y `27px` en móvil.

### Navigation
- La cabecera sticky tiene wordmark textual, enlaces de sección y acción principal; en estado desplazado invierte a fondo marrón y texto crema.
- Los enlaces reducen opacidad al pasar el cursor. En móvil, la navegación de escritorio se reemplaza por un botón de menú de `44px` y un panel de papel de al menos `220px`; el panel se adapta al estado oscuro de la cabecera.

### Hero Question
- Titular de ancho limitado con pregunta rotativa en español y cursor de escritura; respeta `prefers-reduced-motion` mostrando la frase inicial sin animación.
- La columna lateral reserva el espacio para retrato y valoración. Los marcadores indican claramente que la información aún debe completarse.

## Do's and Don'ts

### Do:
- **Do** conserva el crema, el marrón y sus variantes translúcidas como base cromática.
- **Do** usa Schibsted Grotesk con los respaldos sans serif establecidos.
- **Do** mantén el nombre como wordmark textual y el contenido visible en español.
- **Do** conserva los marcadores explícitos donde faltan identidad, muestras de trabajo o pruebas de clientes.
- **Do** incluye foco visible y respeta la preferencia de movimiento reducido en interacciones animadas.

### Don't:
- **Don't** presentes calificaciones, reseñas, proyectos o cifras placeholder como evidencia real.
- **Don't** agregues el monograma a la navegación; la decisión confirmada para esta cabecera es un wordmark textual.

