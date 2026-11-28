# hola-workers

Primer despliegue de una app Next.js en **Cloudflare Workers**, sin base de datos.
Una única página que muestra mi nombre y la fecha de build.

**URL pública:** https://hola-workers.ejcoalejandro.workers.dev

Hecho con Next.js 16 (App Router), TypeScript, Tailwind CSS 4 y `@opennextjs/cloudflare`.

## Cómo arrancarlo en local

```bash
npm install
npm run dev        # desarrollo normal en http://localhost:3000
npm run preview    # compila con el adaptador y ejecuta la app en el motor de Workers (http://localhost:8787)
```

`preview` es la prueba que más se parece a producción: usa el mismo runtime que Cloudflare.

## Cómo desplegarlo

```bash
npx wrangler login   # una vez: autoriza a wrangler en mi cuenta de Cloudflare
npm run deploy       # compila y publica; al final imprime la URL *.workers.dev
```

## Qué hay de Cloudflare en el proyecto

| Archivo | Para qué sirve |
|---|---|
| `wrangler.jsonc` | Configuración del Worker: nombre, archivo principal (`.open-next/worker.js`), carpeta de estáticos y flags de compatibilidad (`nodejs_compat`). Sin bindings de D1: aquí no hay base de datos |
| `open-next.config.ts` | Configuración del adaptador de OpenNext (vacía: no se usa caché externa) |
| `package.json` | Scripts `preview`, `deploy`, `upload` y `cf-typegen` |
| `next.config.ts` | Incluye `initOpenNextCloudflareForDev()` para el desarrollo local |
| `.gitignore` | Ignora `.open-next` y `.wrangler`, que son resultado de compilar |

## Problemas que encontré (y cómo los resolví)

- **Error 500 (`error code: 1101`) tras el primer deploy.** `npx wrangler tail` mostraba
  `This promise was created by a request that has since ended`. La causa: la plantilla de Next.js 16
  activa `cacheComponents` y `partialPrefetching`, y el adaptador de Cloudflare todavía no soporta
  Cache Components por completo (lo avisa el propio build). Solución: quitar esas dos opciones de
  `next.config.ts`. Se reproducía igual con `npm run preview`, así que se pudo arreglar en local antes de
  volver a desplegar.
- **`ERR_SSL_VERSION_OR_CIPHER_MISMATCH` justo después del primer deploy.** Cloudflare tarda unos minutos
  en emitir el certificado HTTPS del subdominio `workers.dev` nuevo. Pasados unos minutos, cargó.
- **Aviso de Windows.** OpenNext avisa de que no es totalmente compatible con Windows y recomienda WSL.
  En mi caso el build y el deploy funcionaron en Windows.

## La fecha de build

La fecha se calcula al compilar, no en cada visita: la página no usa datos dinámicos, así que Next.js la
genera una sola vez y la sirve ya hecha. Por eso cambia con cada `npm run deploy`.