# AGENTS.md — cv-web (J Solución Tecnológica + CV personal)

> Sitio de la agencia **J Solución Tecnológica** (home, servicios, proyectos, trabajo, contacto, legales)
> con el CV personal en `/cv`. Astro estático → GitHub Pages → dominio propio.

## 1. Stack y estructura

- Astro (build estático, 7 páginas). Sin framework de UI, sin datos remotos.
- `src/data/agencia.ts` — **fuente única** de la agencia: nombre, RIF, domicilio fiscal, email, WhatsApp, servicios.
  Lo que cambies ahí se propaga a home, footer y las 4 páginas legales en el siguiente build.
- `src/data/perfil.ts` — datos del CV personal (`/cv`) y del PDF.
- `src/data/demo.ts` — datos de la **demo en vivo de condominios** que se publica en la home (§6): edificio,
  URL, stack y las 2 cuentas de vista limitada. La cuenta admin nunca va aquí ni en ningún otro archivo.
- `public/cv.pdf` — PDF del CV; se regenera con CDP `printToPDF` contra `/cv`, no se edita a mano.
- `CNAME` = `jsolucionestegnologicas.com`. `astro.config.mjs` define `base` para que `/cv` funcione bajo el dominio.

## 2. Comandos

```bash
npm ci
npm run build          # dist/
npm run preview        # sirve dist/ para revisar local
```

## 3. Deploy

- Repo `juancito8812/cv-web`. `CNAME` = dominio propio sobre GitHub Pages.
- `.github/workflows/deploy.yml` **solo escucha `main`** (verificado 9-nov-2026): un push a `preview` NO publica.
  `.github/workflows/preview-build.yml` compila `preview` solo para validar (CI, sin deploy). Staging real
  para previews: `https://jsolucion.serverjr.uk` (nginx debianm700, noindex).
- Workflow `.github/workflows/deploy.yml` corre en cada push a `main`: build + publicar en Pages.
- Cloudflare delante (proxy + SSL strict). Tras un deploy, verificar en vivo:
  `curl -s https://jsolucionestegnologicas.com/legal/aviso-legal/ | grep -o 'P-001347077'`.
- Camino obligatorio del dueño: rama secundaria → push a `preview` → OK explícito → merge ff-only a `main`.

## 4. Datos fiscales y contacto (verificado 2026-11-09)

- Titular: **Juan Raudel Sánchez Payán** — RIF SENIAT `P-001347077` (persona natural).
- Domicilio fiscal: Av. Los Roques, Edif. Goaigoaza, Piso 8, Apto 5, Conjunto Residencial Villa Panamericana,
  Guarenas, Miranda, Zona Postal 1220.
- Se muestran en `/legal/aviso-legal/`, `/legal/privacidad/`, `/legal/terminos/`, `/legal/cookies/` y en el footer.
- Copia canónica de estos datos en Bitwarden: carpeta **Documentos fiscales** → *RIF SENIAT - Juan Raudel Sanchez Payan*.
- Email público del sitio: `contacto@jsolucionestegnologicas.com`. Entra por **Cloudflare Email Routing**
  (regla `contacto@` + catch-all) y reenvía a `juanraudel170@gmail.com`. El gmail personal **solo** aparece en `/cv`.
- Envío saliente: **Resend** con `from juan@jsolucionestegnologicas.com` (clave en `~/.secrets/jsolucion-mail.env`
  y en Bitwarden *ENV · J Solución Mail*). Brevo queda como respaldo.

## 5. Trampas

1. No pongas el gmail personal en `agencia.ts`: el sitio debe mostrar el correo de marca; el personal vive en `perfil.ts`.
2. Si cambias `CNAME` o `base`, revisa que `/cv` y `/cv.pdf` sigan resolviendo (son rutas con `base` propio).
3. Los textos legales leen `agencia.ts`; si `rif` queda vacío el sitio escribe "RIF en trámite" — no lo dejes vacío.
4. El CI fija Node 22.23.4 por un bug del toolcache; no "modernizar" la versión sin probar el workflow.
5. Verificar siempre la página real después del deploy; el CI verde no garantiza que el dominio sirvió el commit nuevo.
6. **Rendimiento móvil cerrado (26-nov-2026): no volver a Google Fonts.** Las fuentes viven en
   `public/fonts/` (Inter + JetBrains Mono, cada una con su `OFL-*.txt`) y se cargan desde
   `src/styles/fonts.css`; el CSS va en línea (`inlineStylesheets: 'always'` en `astro.config.mjs`).
   Si agregas una familia, descarga el `.woff2` y su licencia OFL al repo — no un `<link>` externo.
   `SITE_URL=https://jsolucion.serverjr.uk npm run build` compila la preview con su propio canonical;
   sin `SITE_URL` el canonical apunta al dominio de producción. Baseline verificado en vivo (26-nov):
   100/100/100/100 en home, `/cv/` y legales, LCP 0.8 s.
7. Al tocar el catálogo, grepear el producto retirado en el HTML servido y el PDF:
   `grep -o 'Condominios App' <html-servido> | wc -l` → 0 (la tarjeta se retiró el 15-nov-2026; queda solo la
   demo en vivo de §6, que se llama "Condominios" sin "App").

## 6. Demo en vivo de condominios (publicada 15-nov-2026)

- La home lleva un bloque "Demo abierta · Residencial Los Samanes" dentro de la sección de trabajo: edificio
  ficticio funcionando de verdad en `https://condominios-demo.serverjr.uk` (app Next.js + Postgres en su propio
  VPS, no este repo — el código vive en `condominios-app`).
- **Regla de credenciales**: solo se publican las 2 cuentas de vista limitada (junta de condominio y un vecino),
  definidas en `src/data/demo.ts` con el correo ofuscado en cliente (`data-mail` + noscript). La cuenta
  **admin nunca** se publica ni en texto ni en comentario HTML ni en `data-*`: es un panel con permisos totales
  abierto a internet. Antes de pushear cualquier cambio del bloque: `grep -o 'directivo@\|inquilino-' <html>`
  (=1 cada uno) y que no exista ningún email de admin en el HTML servido.

- Segundo demo en la home (29-nov-2026): ERP/POS en `https://erp.serverjr.uk` (código en `erp-seychelles`,
  debianm700). Datos en `src/data/demo.ts` (`demoErp`). Solo se publican cuentas de vista limitada
  (`cajero.vic1` y `tienda.vic`); las cuentas `admin` y `almacen` central nunca se publican. Verificación:
  `curl -s https://jsolucionestegnologicas.com/ | grep -c 'cajero.vic1\|tienda.vic'` (1 cada uno) y que
  `admin1234\|almacen1234` no aparezcan en el HTML servido. Logins validados contra el demo real antes de
  publicar; si se rotan contraseñas en erp-seychelles, actualizar `demo.ts` en el mismo commit.
- **URLs con barra final obligatoria (30-nov-2026)**: Pages sirve `/legal/x/` y `/cv/`; la versión sin barra
  devuelve 301. Canonical, `og:url` y todos los enlaces internos deben llevar la barra final, o Google reporta
  "página con redirección" y "duplicada sin versión canónica". Verificación:
  `grep -ro 'href="/\(legal/[a-z-]*\|cv\)"' dist --include=*.html | wc -l` → 0.
- El sitemap (`src/pages/sitemap.xml.ts`, 6 URLs) debe estar registrado en Search Console
  (`sc-domain:jsolucionestegnologicas.com`); registrado el 30-nov-2026.
- Las credenciales del demo se validaron contra la app real al publicarlas; si se rotan en el VPS, actualizar
  `src/data/demo.ts` en el mismo commit y volver a probarlas con login real.
- Verificación del bloque en producción:
  `curl -s https://jsolucionestegnologicas.com/ | grep -c 'Los Samanes'` (≥1) y
  `curl -s -o /dev/null -w '%{http_code}' https://condominios-demo.serverjr.uk/` (307 → redirect a login; 200 OK).

## Grafo de conocimiento (understand-anything)

Este repo tiene un grafo de conocimiento listo en `.ua/knowledge-graph.json`: nodos (files, endpoints, tables, flows de negocio), aristas y dominios. **Para entender el código, lee primero el grafo** — no el árbol completo. Uso y regeneración: `../GRAFOS-CODIGO.md` (raíz del workspace). En Hermes hay skills `understand-*` listas. El `.ua/` no se commitea (regenerable).
