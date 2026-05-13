---
layout: ../../layouts/BlogPost.astro
titulo: "Cómo leer PageSpeed Insights sin marearte (guía para no-técnicos)"
descripcion: "Google te da un número del 1 al 100. ¿Qué significa? ¿Qué pasa si tienes 45? Te traduzco las métricas más importantes en lenguaje humano."
fecha: "2025-05-22"
categoria: "Herramientas"
tiempoLectura: "5 min"
---

PageSpeed Insights es una herramienta gratuita de Google que analiza qué tan rápido carga tu sitio. Entras a [pagespeed.web.dev](https://pagespeed.web.dev), pegas tu URL y en 30 segundos tienes un informe lleno de números, términos técnicos y gráficos de colores.

La mayoría de las personas lo cierra a los 10 segundos porque parece diseñado para programadores. No lo está. Te lo traduzco.

## El número principal (0-100)

Lo primero que ves es un número en un círculo de color. Este número es el **puntaje de rendimiento** de tu sitio.

- 🔴 **0-49 (Rojo):** Tu sitio tiene problemas serios. Estás perdiendo clientes de forma activa.
- 🟡 **50-89 (Amarillo):** Hay margen de mejora. No es urgente pero sí importante.
- 🟢 **90-100 (Verde):** Tu sitio está bien optimizado.

**Importante:** hay dos puntajes, uno para **móvil** y otro para **escritorio**. El de móvil casi siempre es más bajo, y es el más importante: Google usa el puntaje móvil para rankear tu sitio.

## Las 4 métricas que realmente importan

### 1. LCP — Largest Contentful Paint
**¿Qué es?** El tiempo que tarda en aparecer el elemento más grande de tu página (generalmente una imagen o el título principal).

**¿Qué pasa si es alto?** El usuario ve una pantalla en blanco o cargando por demasiado tiempo.

**Meta:** Menos de 2,5 segundos es bueno. Más de 4 segundos es problema.

### 2. FID / INP — Interaction to Next Paint
**¿Qué es?** Cuánto tarda tu página en responder cuando el usuario hace clic en algo.

**¿Qué pasa si es alto?** El usuario hace clic y nada pasa. O pasa después de un delay notorio. Sensación de que el sitio "está colgado".

**Meta:** Menos de 200ms es bueno.

### 3. CLS — Cumulative Layout Shift
**¿Qué es?** Cuánto se "mueven" los elementos de tu página mientras carga. ¿Alguna vez quisiste hacer clic en algo y en el último momento se movió y apretaste otra cosa? Eso es CLS alto.

**¿Qué pasa si es alto?** Frustración del usuario. Clics accidentales. Sensación de página mal hecha.

**Meta:** Menos de 0,1 es bueno.

### 4. FCP — First Contentful Paint
**¿Qué es?** El tiempo hasta que aparece el primer elemento visible en pantalla (aunque sea solo texto o un elemento pequeño).

**Meta:** Menos de 1,8 segundos.

## Las recomendaciones del informe (sin tecnicismos)

El informe te va a mostrar una lista de "oportunidades" con nombres intimidantes. Aquí la traducción de las más comunes:

| Lo que dice el informe | Lo que significa | Qué hacer |
|---|---|---|
| "Serve images in next-gen formats" | Tus imágenes son en JPG o PNG cuando podrían ser WebP o AVIF (formatos más livianos) | Convertir imágenes a WebP antes de subirlas |
| "Eliminate render-blocking resources" | Hay archivos CSS o JS que bloquean la carga de la página | Requiere intervención técnica |
| "Reduce unused JavaScript" | Tu sitio carga código que nunca usa | Depende de tu tecnología (en WordPress, desactivar plugins no usados ayuda) |
| "Properly size images" | Subiste una imagen de 3000x3000px donde solo se muestra a 300x300px | Redimensionar imágenes antes de subirlas |
| "Enable text compression" | El servidor no comprime el texto antes de enviarlo | Configuración del servidor |

## Lo que puedes arreglar hoy sin ser programador

1. **Comprime y redimensiona tus imágenes** antes de subirlas. Herramienta: [Squoosh.app](https://squoosh.app) (gratis, funciona en el navegador).
2. **Desactiva plugins de WordPress que no uses.** Cada plugin activo suma tiempo de carga.
3. **Usa un plugin de caché en WordPress** si no tienes uno (WP Super Cache o W3 Total Cache, ambos gratuitos).

Lo demás generalmente requiere intervención técnica o, mejor aún, replantearse si el sistema actual (WordPress, Wix, etc.) es el correcto para lo que necesitas.

> ¿Tienes el informe delante y no sabes qué priorizar? En el Eco-Diagnóstico Express lo leemos juntos y te entrego un plan de acción ordenado por impacto real.
