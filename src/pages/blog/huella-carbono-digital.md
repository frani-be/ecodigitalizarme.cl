---
layout: ../../layouts/BlogPost.astro
titulo: "¿Tu web está contaminando? Cómo medir la huella de carbono de tu sitio"
descripcion: "Cada segundo de carga innecesaria consume energía en servidores que nunca se apagan. Te explico cómo medir el impacto de tu sitio y qué hacer para reducirlo."
fecha: "2025-05-01"
categoria: "Huella digital"
tiempoLectura: "4 min"
---

Internet no es un lugar mágico e intangible. Es una red física de servidores que consumen electricidad las 24 horas, los 365 días del año.

**Cada vez que alguien entra a tu sitio, un servidor se activa, procesa información y la envía a la pantalla de tu visitante.** Si tu sitio es lento, ese servidor trabaja más tiempo y consume más energía. Si tu sitio tiene imágenes sin comprimir, archivos pesados o código innecesario, el consumo se multiplica.

Para una Pyme sustentable, esto es una contradicción difícil de ignorar.

## ¿Cuánto contamina realmente una web?

Según [Website Carbon Calculator](https://www.websitecarbon.com/), el sitio web promedio produce **1,76 gramos de CO₂ por visita**. Si tienes 1.000 visitas al mes, son casi 2 kilos de CO₂ al año solo por tu web.

No es el mayor problema del planeta, pero si tu marca habla de economía circular, reciclaje o impacto positivo, esos 2 kilos son coherencia o incoherencia dependiendo de si los conoces o los ignoras.

## Cómo medir la huella de carbono de tu sitio (en 2 minutos)

Tienes dos herramientas gratuitas:

**1. Website Carbon Calculator (websitecarbon.com)**
Pegas la URL de tu sitio y en segundos te dice cuánto CO₂ produce por visita y cómo se compara con el promedio global. También te dice si el servidor usa energía renovable.

**2. PageSpeed Insights (pagespeed.web.dev)**
Aunque está pensada para velocidad, un sitio rápido es directamente un sitio con menor huella de carbono. Si tu puntaje está bajo 70 en mobile, tu sitio probablemente está desperdiciando energía.

## ¿Qué hace que un sitio sea más o menos contaminante?

Las variables más importantes son:

- **Peso de la página:** Imágenes sin comprimir, scripts innecesarios, fuentes que se descargan completas cuando solo usas el 20%.
- **Número de peticiones HTTP:** Cada elemento que carga tu web (imagen, fuente, script) es una petición al servidor. Menos peticiones = menos consumo.
- **Tipo de hosting:** Un sitio en un servidor de energía renovable tiene una huella hasta 6 veces menor que uno en un servidor convencional.
- **Tipo de tecnología:** Los sitios estáticos (como los de GitHub Pages) solo consumen energía cuando alguien los visita. Los sitios en WordPress o sistemas dinámicos ejecutan código en el servidor en cada visita, incluso si la página no cambió nada desde ayer.

## Qué puedes hacer hoy

Si no vas a cambiar tu web completa mañana (lo entiendo), estas acciones tienen impacto inmediato:

1. **Comprime tus imágenes antes de subirlas.** Usa TinyPNG o Squoosh. Una imagen de 3MB puede bajar a 300KB sin que notes diferencia visual.
2. **Revisa PageSpeed Insights.** Sigue las recomendaciones del ítem "Reduce unused JavaScript" y "Serve images in modern formats".
3. **Elimina plugins y scripts que no usas.** En WordPress, cada plugin activo es código que se ejecuta en cada visita.

## La solución de raíz

Si quieres una coherencia real entre tus valores y tu tecnología, el camino es migrarte a un sitio estático. Un sitio en GitHub Pages:

- Solo consume energía cuando hay una visita real.
- Carga en menos de 1 segundo (lo que también reduce el rebote y mejora tus ventas).
- No necesita un servidor siempre encendido.
- Es gratuito para siempre.

No es magia. Es elegir la tecnología correcta para un negocio con propósito.

> ¿Quieres saber cuánto contamina tu sitio específicamente y qué hacer? El Eco-Diagnóstico Express incluye exactamente eso, más una hoja de ruta para arreglarlo.
