# FitTrack · Seguimiento de entrenamientos

Actividad sumativa semana 8 · **Desarrollo Frontend II (PFY2202)**
"Desarrollando componentes frontend con calidad en el código".

Aplicación en **React** (HTML, JavaScript y CSS) para registrar y seguir planes de ejercicio.

## Enlaces del proyecto

- [Aplicación desplegada en GitHub Pages](https://nebulosvs.github.io/fitness-sofia-medina-PFY2202/)
- [Repositorio GitHub](https://github.com/nebulosvs/fitness-sofia-medina-PFY2202)
- [Documentación de pruebas y evidencias](evidencias/PRUEBAS.md)

## Funcionalidades

| Requisito de la pauta | Dónde está |
| --- | --- |
| API **REST** mock para listar entrenamientos (título, duración, categoría) | `GET /api/workouts` y `GET /api/workouts/:id` en `src/mocks/handlers.js` |
| API **GraphQL** mock con detalles (ejercicios, repeticiones, calorías) | `query WorkoutDetails($id)` en `POST /graphql` (`src/mocks/handlers.js`) |
| Listar entrenamientos | Página principal `/` con búsqueda y filtro por categoría (Cardio, Fuerza, Flexibilidad, HIIT) |
| Ver el detalle de cada uno | `/entrenamientos/:id`: duración, nivel, calorías, series totales y tabla de ejercicios |
| Registrar y seguir planes de ejercicio | `/mi-plan`: agregar o quitar entrenamientos, registrar o deshacer sesiones, minutos entrenados y meta semanal |
| Registro de usuario | `/perfil`: nombre, objetivo y meta semanal, con validación |

El plan y el perfil se guardan en `localStorage`, así que el avance se mantiene al recargar.

Todas las llamadas al backend las responde **MSW** (Mock Service Worker):
en el navegador con un Service Worker (`src/mocks/browser.js`) y en Jest con un servidor de Node (`src/mocks/server.js`).
Los dos usan los mismos handlers, así que **no se necesita un backend real** ni para la app, ni para Jest, ni para Cypress.

## Tecnologías

- React 18 + React Router 6, empaquetado con Vite
- MSW 2 (REST y GraphQL mock)
- Jest 29 + React Testing Library + user-event + jest-dom (pruebas unitarias e integración)
- Cypress 15 (pruebas E2E)
- ESLint 9 (reglas para JS, React, Hooks, Jest y Cypress)

## Requisitos

- Node.js 22 recomendado (versión utilizada en las pruebas)
- npm

## Instalación

```bash
npm ci
```

Esto también descarga el programa de Cypress (la primera vez tarda un poco).

## Ejecutar la app

```bash
npm run dev
```

Abre http://127.0.0.1:5173. En la consola del navegador verás `[MSW] Mocking enabled.`

## Pruebas unitarias con cobertura

```bash
npm test               # corre las pruebas
npm run test:coverage  # corre las pruebas y genera el reporte de cobertura
```

El reporte HTML queda en `coverage/lcov-report/index.html`.
Jest está configurado para fallar si la cobertura baja de **90%** (`jest.config.js`).

### Resultado de cobertura

76 pruebas en 12 suites, todas exitosas. Las instrucciones solicitan un mínimo del 70% de cobertura y la pauta exige 90% para alcanzar Completamente Logrado (CL). El proyecto supera ambos umbrales en las cuatro métricas instrumentadas.

| Métrica | Cobertura | Umbral configurado en Jest |
| --- | --- | --- |
| Sentencias (Stmts) | **100%** (203/203) | 90% |
| Ramas (Branch) | **100%** (129/129) | 90% |
| Funciones (Funcs) | **100%** (76/76) | 90% |
| Líneas (Lines) | **100%** (182/182) | 90% |

### Organización de las pruebas

Las pruebas están en `src/__tests__/`, separadas por capa. Cada archivo explica al inicio qué prueba.

| Carpeta | Qué se prueba |
| --- | --- |
| `api/` | Cliente REST y GraphQL con MSW: respuestas correctas, 404, errores HTTP y errores GraphQL |
| `utils/` | Formato de duración y fechas, filtro, resumen del plan y `localStorage` |
| `context/` | Reducer del plan (función pura) y `PlanProvider` / `usePlan` con persistencia |
| `hooks/` | `useAsync`: carga, error, reintento, cambio de dependencias y desmontaje |
| `components/` | Tarjeta, filtro, mensajes de estado, tabla de ejercicios y encabezado |
| `pages/` | Flujos de datos REST + GraphQL hacia la UI e interacciones del usuario en cada página |
| `integration/` | La app completa con rutas: lista → detalle → agregar al plan → registrar sesión, registro y 404 |

`src/setupTests.js` levanta el servidor MSW antes de las pruebas. Si alguna prueba hace una petición
sin handler, falla (`onUnhandledRequest: 'error'`). Los casos de error usan `server.use(...)` solo en esa prueba.

## Pruebas E2E con Cypress

Opción 1, un solo comando (levanta la app, corre Cypress en modo headless y la detiene):

```bash
npm run e2e
```

Opción 2, con la interfaz de Cypress:

```bash
npm run dev        # en una terminal
npm run cy:open    # en otra terminal, elige "E2E Testing"
```

8 pruebas E2E en `cypress/e2e/`:

| Archivo | Flujo del usuario |
| --- | --- |
| `1-listar-entrenamientos.cy.js` | Ver la lista de entrenamientos con título, categoría y duración |
| `2-buscar-y-filtrar.cy.js` | Filtrar por categoría; buscar por nombre y ver el aviso sin resultados |
| `3-ver-detalle.cy.js` | Abrir el detalle (ejercicios, repeticiones, calorías) y volver; entrenamiento inexistente |
| `4-seguir-plan.cy.js` | Agregar al plan, registrar sesiones y comprobar que se mantienen al recargar; deshacer y quitar |
| `5-registro-usuario.cy.js` | Validación del registro, guardar perfil, saludo y cumplimiento de la meta semanal |

Los comandos `cy.visitWorkouts()` y `cy.openWorkout(titulo)` están en `cypress/support/commands.js`.

## Linting

```bash
npm run lint
```

Configuración en `eslint.config.js`. El proyecto pasa sin errores ni advertencias.

## Estructura

```
├── evidencias/              Capturas y documentación de pruebas
├── cypress/                 Pruebas E2E y comandos de Cypress
├── public/mockServiceWorker.js   Service Worker de MSW (generado con `npx msw init public`)
├── src/
│   ├── api/client.js        Llamadas REST y GraphQL
│   ├── components/          Componentes reutilizables
│   ├── context/             Estado del plan y perfil (Context + useReducer)
│   ├── hooks/useAsync.js    Hook para cargar datos con estado de carga y error
│   ├── mocks/               Datos y handlers de MSW (navegador y Node)
│   ├── pages/               Páginas: lista, detalle, mi plan, perfil, 404
│   ├── utils/               Formato, filtro, resumen y localStorage
│   ├── __tests__/           Pruebas unitarias y de integración
│   └── test-utils/          Helper para renderizar con Router y Provider
├── jest.config.js
├── cypress.config.js
└── eslint.config.js
```
## Compilación y despliegue

Para generar la compilación de producción:

```bash
npm run build
```

Para verificar localmente la compilación:

```bash
npm run preview
```

La compilación genera la carpeta `dist/`. La vista previa está disponible en:

http://localhost:4173/fitness-sofia-medina-PFY2202/

### Despliegue en GitHub Pages

Para compilar y publicar la aplicación:

```bash
npm run deploy
```

El despliegue utiliza `gh-pages` para publicar el contenido de `dist/` en la rama `gh-pages` del repositorio.

La aplicación está configurada para utilizar HashRouter en producción y BrowserRouter en desarrollo, manteniendo la compatibilidad con MSW y las pruebas automatizadas.

**Resumen de comandos:**

| Comando | Descripción |
| --- | --- |
| `npm run build` | Genera la compilación de producción. |
| `npm run preview` | Permite verificar localmente la compilación. |
| `npm run deploy` | Publica la aplicación en GitHub Pages. |

## Resultados de verificación

| Verificación | Resultado |
| --- | --- |
| Jest y React Testing Library | 76/76 pruebas exitosas (12 suites) |
| Cobertura instrumentada | 100% en sentencias, ramas, funciones y líneas |
| Cypress | 8/8 pruebas E2E exitosas (5 archivos) |
| ESLint | Sin errores ni advertencias |
| Compilación | Exitosa |

## Evidencias

Las 23 capturas se organizan en cuatro categorías:

- [Funcionalidades](evidencias/funcionalidad/): catálogo, filtros, búsqueda, detalle, perfil y seguimiento del plan.
- [Diseño responsive](evidencias/responsive/): escritorio, tablet y móvil.
- [Situaciones excepcionales](evidencias/casos-excepcionales/): búsqueda sin resultados, entrenamiento inexistente, validación del perfil y plan vacío.
- [Pruebas automatizadas](evidencias/testing/): Jest, cobertura, Cypress, ESLint y compilación.

El registro detallado de casos, resultados y capturas se encuentra en [PRUEBAS.md](evidencias/PRUEBAS.md).

## Contexto académico

Proyecto desarrollado para la evaluación sumativa de la semana 8 de Desarrollo Frontend II (PFY2202). Los datos de entrenamientos y las respuestas de las APIs son simulados; no se requiere un servidor backend real.
