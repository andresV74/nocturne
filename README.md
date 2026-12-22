# Nocturne Velvet

Aplicación Next.js con App Router para el catálogo y la experiencia de compra de Nocturne Velvet.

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
- `pnpm typecheck` — verifica los tipos con TypeScript.
- `pnpm test` — ejecuta las pruebas unitarias y de integración con Vitest.
- `pnpm test:watch` — ejecuta Vitest en modo escucha.
- `pnpm test:coverage` — ejecuta las pruebas con cobertura y verifica los umbrales.
- `pnpm test:e2e` — ejecuta las pruebas E2E con Playwright.
- `pnpm test:e2e:ui` — abre la interfaz de Playwright.
- `pnpm test:all` — ejecuta cobertura y pruebas E2E.
- `pnpm clean` — limpia artefactos de Next.js.

## Pruebas

La suite de pruebas se organiza en cuatro capas:

- `tests/unit` — utilidades, catálogo y hooks.
- `tests/integration` — componentes y páginas con Testing Library y jsdom.
- `tests/e2e` — flujos reales en Chromium (escritorio y móvil) con Playwright, incluyendo auditorías de accesibilidad con axe.
- `tests/setup` y `tests/utils` — configuración global, mocks de Next.js/Motion y helpers de render.

### Requisitos para E2E

Instalar el navegador de Playwright una sola vez:

```bash
pnpm exec playwright install chromium
```

Las pruebas E2E levantan automáticamente el build de producción en `http://127.0.0.1:3000`. Si ese puerto está ocupado, se puede indicar otro con `PLAYWRIGHT_PORT=3100 pnpm test:e2e`.

La cobertura mínima exigida es de 70 % en líneas, sentencias y funciones, y 60 % en ramas. CI ejecuta lint, verificación de tipos, cobertura, build y E2E en `.github/workflows/ci.yml`.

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
