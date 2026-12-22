# Nocturne Velvet

Aplicación Next.js con App Router para el catálogo y la experiencia de compra de ÉLAN Atelier.

## Requisitos

- Node.js 20 o superior (recomendado: Node.js 24 LTS)
- pnpm 12.30.1

## Instalación

```bash
pnpm install
```

## Desarrollo

```bash
pnpm dev
```

## Scripts

- `pnpm dev` — inicia el servidor de desarrollo.
- `pnpm build` — genera el build de producción.
- `pnpm start` — inicia el servidor de producción.
- `pnpm lint` — ejecuta ESLint.
- `pnpm clean` — limpia artefactos de Next.js.

## Variables de entorno

La aplicación no requiere variables de entorno para funcionar. Si se integra Gemini, copiar `.env.example` a `.env.local` y definir `GEMINI_API_KEY`.

En producción, configurar los secretos en el panel de Vercel (`Project Settings → Environment Variables`); no commitear `.env.local`.

## Despliegue en Vercel

1. Importar el repositorio en Vercel.
2. Usar la configuración de Next.js:
   - **Framework Preset:** Next.js
   - **Root Directory:** `.`
   - **Install Command:** automático (o `pnpm install --frozen-lockfile`)
   - **Build Command:** `pnpm build`
   - **Output Directory:** automático (`.next`)
   - **Node.js Version:** 24.x (o 22.x)
3. Vercel detecta pnpm mediante `packageManager` y `pnpm-lock.yaml`.
4. Configurar las variables de entorno necesarias y desplegar primero como Preview.
