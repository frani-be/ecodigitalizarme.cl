# ecodigitalizarme — Sitio web

Sitio estático construido con [Astro](https://astro.build), desplegado en GitHub Pages.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

Abre http://localhost:4321 en el navegador.

## Build para producción

```bash
npm run build
```

Genera la carpeta `dist/` con el sitio estático listo para subir.

## Preview del build

```bash
npm run preview
```

---

## Estructura del proyecto

```
sitio-web/
├── public/
│   ├── favicon.svg
│   └── CNAME              ← dominio para GitHub Pages
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── SEOHead.astro
│   ├── layouts/
│   │   ├── Base.astro
│   │   └── BlogPost.astro
│   ├── pages/
│   │   ├── index.astro        ← Home / Landing
│   │   ├── servicios.astro
│   │   ├── precios.astro
│   │   ├── contacto.astro
│   │   ├── 404.astro
│   │   └── blog/
│   │       ├── index.astro    ← Listado del blog
│   │       ├── huella-carbono-digital.md
│   │       ├── que-es-github-pages.md
│   │       ├── seo-para-pymes-sustentables.md
│   │       ├── pagespeed-sin-marearse.md
│   │       ├── digitalizar-procesos-sin-gastar.md
│   │       └── coherencia-digital.md
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Despliegue en GitHub Pages

### Primera vez

1. Crea un repositorio en GitHub (ej: `ecodigitalizarme.cl`).
2. Inicializa git **dentro de `sitio-web/`** (esta carpeta es la raíz del repo):
   ```bash
   cd sitio-web
   git init
   git remote add origin https://github.com/TU_USUARIO/ecodigitalizarme.cl.git
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```
3. En GitHub → Settings → Pages → Source: **GitHub Actions**.
4. El archivo `.github/workflows/deploy.yml` ya está listo.
5. Cada push a `main` desplegará automáticamente.

### Workflow de despliegue automático

El archivo `.github/workflows/deploy.yml` ya está incluido en el proyecto y listo para usar.

### Dominio personalizado (ecodigitalizarme.cl)

El archivo `public/CNAME` ya contiene `ecodigitalizarme.cl`.

En tu proveedor de dominio (.cl), configura estos registros DNS:

```
Tipo A    @    185.199.108.153
Tipo A    @    185.199.109.153
Tipo A    @    185.199.110.153
Tipo A    @    185.199.111.153
Tipo CNAME  www  tu-usuario.github.io
```

Reemplaza `tu-usuario` con tu nombre de usuario de GitHub.

---

## Agregar artículos al blog

Crea un archivo `.md` en `src/pages/blog/` con este frontmatter:

```markdown
---
layout: ../../layouts/BlogPost.astro
titulo: "Título del artículo"
descripcion: "Descripción para SEO (máx 155 caracteres)"
fecha: "2025-06-12"
categoria: "Herramientas"   ← opciones: Huella digital, Herramientas, SEO, Digitalización, Estrategia
tiempoLectura: "5 min"
---

Contenido del artículo en Markdown...
```

El nombre del archivo se convierte en la URL: `mi-articulo.md` → `/blog/mi-articulo`

---

## Sistema de diseño

Ver `src/styles/global.css` para todas las variables CSS y clases de utilidad disponibles.

**Paleta principal:**
- `--verde-menta: #7DC9A0` — acento primario
- `--gris-oscuro: #3D4447` — texto principal
- `--gris-medio: #7A8387` — texto secundario
- `--blanco: #FFFFFF` / `--crema: #F8F8F6` — fondos
