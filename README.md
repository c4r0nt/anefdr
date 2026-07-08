# Portfolio — Ane Fernández de Retana

Portfolio personal de ciberseguridad. Hecho con **React + Vite + Tailwind CSS**.
Bilingüe (ES/EN), con tema claro/oscuro y una terminal interactiva.

---

## 🚀 Cómo publicarlo en internet (paso a paso)

Tienes dos caminos. El **más fácil es Vercel** (recomendado). Los dos son
gratis y dan HTTPS automático.

### Antes de empezar
1. Crea una cuenta gratuita en **GitHub** (github.com) si no la tienes.
2. Crea una cuenta en **Vercel** (vercel.com) y entra con tu GitHub.

---

### Opción A — Vercel (recomendada, sin tocar la terminal)

1. **Sube este proyecto a GitHub:**
   - En GitHub, pulsa `New repository`, ponle un nombre (p. ej. `portfolio`),
     déjalo público y pulsa `Create repository`.
   - En la página del repo vacío, pulsa `uploading an existing file` y arrastra
     **todo el contenido de esta carpeta** (incluidas `src/`, `public/`,
     `package.json`, etc.). Confirma con `Commit changes`.

2. **Conéctalo a Vercel:**
   - En Vercel, pulsa `Add New… → Project`.
   - Elige el repositorio que acabas de subir → `Import`.
   - Vercel detecta Vite solo. No cambies nada y pulsa `Deploy`.
   - En ~1 minuto tendrás una URL tipo `https://portfolio-ane.vercel.app` 🎉

3. **(Opcional) Dominio propio:** en el proyecto → `Settings → Domains` puedes
   añadir tu propio dominio si compras uno.

---

### Opción B — Con la terminal (Netlify o Vercel CLI)

```bash
# 1. Instala dependencias
npm install

# 2. Comprueba que se ve bien en local
npm run dev        # abre http://localhost:5173

# 3. Genera la versión de producción
npm run build      # crea la carpeta dist/

# 4a. Desplegar con Vercel
npm i -g vercel && vercel

# 4b. …o con Netlify
npm i -g netlify-cli && netlify deploy --prod --dir=dist
```

---

## ✅ Antes de publicar, revisa

- **CV**: los dos PDF ya están en `public/`
  (`cv-ane-fernandez-de-retana-es.pdf` y `-en.pdf`). El botón descarga el que
  corresponde al idioma activo.
- **Capturas de proyectos**: en `src/App.jsx`, dentro de `PROYECTOS`, cada
  proyecto tiene una lista `imagenes` con `src: null`. Sube tus capturas a
  `public/img/` y cambia `src: null` por `src: "/img/tu-captura.png"`.
- **GitHub de los proyectos**: verifica que existan estos repos con ese nombre
  exacto: `github.com/c4r0nt/CyberToolKit` y `github.com/c4r0nt/PhishCheck`.
- **YouTube**: si tienes canal, pon la URL en `PERFIL.youtube` (en `App.jsx`)
  y aparecerá el icono en el pie.

## 🛠️ Editar contenido

Casi todo el contenido está en constantes al principio de `src/App.jsx`:
`PERFIL`, `T` (textos ES/EN), `EXPERIENCIA_TL`, `EDUCACION_TL`, `PROYECTOS`,
`SKILLS`, `CERTIFICACIONES`. Edita ahí y vuelve a desplegar (con Vercel, basta
con subir los cambios a GitHub y se actualiza solo).

---

Hecho con cariño 👾
