# Registro de pruebas y evidencias — FitTrack

## 1. Objetivo

Verificar el funcionamiento de la aplicación de seguimiento de entrenamientos, la integración de servicios REST y GraphQL simulados, la gestión del estado y la persistencia, mediante pruebas manuales, unitarias, de integración y end-to-end (E2E).

## 2. Entorno y herramientas

- React 18, React Router 6 y Vite 6.
- MSW 2 para simular REST y GraphQL en navegador y Node.js.
- Jest 29 y React Testing Library para pruebas unitarias y de integración.
- Cypress 15 para pruebas E2E.
- ESLint 9 para análisis estático.
- Node.js 22 (versión utilizada en las pruebas).
- Entorno local: `http://127.0.0.1:5173`.

## 3. Pruebas funcionales manuales

| ID | Caso | Resultado observado | Evidencia |
| --- | --- | --- | --- |
| CF-01 | Catálogo | Se muestran ocho entrenamientos. | [Captura](funcionalidad/01-catalogo.PNG) |
| CF-02 | Filtro por categoría | Se muestran los entrenamientos de la categoría seleccionada. | [Captura](funcionalidad/02-categoria.PNG) |
| CF-03 | Búsqueda | Se muestran coincidencias con el término ingresado. | [Captura](funcionalidad/03-busqueda-exitosa.PNG) |
| CF-04 | Detalle | Se presentan indicadores y ejercicios del entrenamiento. | [Captura](funcionalidad/04-detalle-entrenamiento.PNG) |
| CF-05 | Perfil | Se muestra la confirmación de perfil guardado. | [Captura](funcionalidad/05-registro-perfil.PNG) |
| CF-06 | Mi plan | Se muestran los entrenamientos agregados y sus controles. | [Captura](funcionalidad/06-mi-plan.PNG) |
| CF-07 | Meta semanal | Se muestra el progreso completo y el mensaje de meta cumplida. | [Captura](funcionalidad/07-meta-semanal-cumplida.PNG) |

## 4. Diseño responsive

Se documenta la adaptación visual mediante capturas en escritorio, tablet y móvil.

| ID | Vista | Evidencia |
| --- | --- | --- |
| CR-01 | Escritorio | [Captura](responsive/01-escritorio.PNG) |
| CR-02 | Tablet | [Captura](responsive/02-tablet.PNG) |
| CR-03 | Móvil: catálogo | [Captura](responsive/03-movil-catalogo.PNG) |
| CR-04 | Móvil: detalle | [Captura](responsive/04-movil-detalle.PNG) |
| CR-05 | Móvil: plan | [Captura](responsive/05-movil-plan.PNG) |
| CR-06 | Móvil: perfil | [Captura](responsive/06-movil-perfil.PNG) |

## 5. Situaciones excepcionales

| ID | Caso | Comportamiento documentado | Evidencia |
| --- | --- | --- | --- |
| CE-01 | Búsqueda sin coincidencias | Mensaje de resultados vacíos. | [Captura](casos-excepcionales/01-busqueda-sin-resultados.PNG) |
| CE-02 | Entrenamiento inexistente | Mensaje de error para un identificador inexistente. | [Captura](casos-excepcionales/02-entrenamiento-inexistente.PNG) |
| CE-03 | Perfil inválido | Validación de los datos del formulario. | [Captura](casos-excepcionales/03-validacion-perfil.PNG) |
| CE-04 | Plan vacío | Mensaje informativo cuando no hay entrenamientos agregados. | [Captura](casos-excepcionales/04-plan-vacio.PNG) |

Los errores HTTP, errores GraphQL y reintentos también se cubren mediante pruebas automatizadas. No se incluye una captura independiente de un fallo de conexión y su recuperación.

## 6. Pruebas unitarias y de integración

Las pruebas se encuentran en `src/__tests__/` y abarcan clientes de API, utilidades, contexto, hooks, componentes, páginas e integración de rutas. MSW permite comprobar respuestas exitosas y errores controlados sin un backend real.

```bash
npm test
npm run test:coverage
```

**Resultado:** 12 suites y 76 pruebas exitosas.

| Métrica | Elementos cubiertos | Cobertura |
| --- | --- | --- |
| Sentencias | 203/203 | 100% |
| Ramas | 129/129 | 100% |
| Funciones | 76/76 | 100% |
| Líneas | 182/182 | 100% |

Las instrucciones establecen un mínimo del 70% y la pauta exige 90% para CL. Jest aplica un umbral global del 90% en las cuatro métricas. Los porcentajes corresponden a los archivos instrumentados por la configuración de cobertura.

Evidencias: [Jest](testing/01-jest.PNG), [Cobertura](testing/02-cobertura.PNG) y [Reporte HTML](testing/06-index.PNG).

## 7. Pruebas E2E con Cypress

```bash
npm run e2e
```

| Archivo | Flujo verificado | Pruebas exitosas |
| --- | --- | --- |
| `1-listar-entrenamientos.cy.js` | Listado de entrenamientos | 1/1 |
| `2-buscar-y-filtrar.cy.js` | Filtros, búsqueda y resultados vacíos | 2/2 |
| `3-ver-detalle.cy.js` | Detalle y entrenamiento inexistente | 2/2 |
| `4-seguir-plan.cy.js` | Registro de sesiones, persistencia, deshacer y quitar | 2/2 |
| `5-registro-usuario.cy.js` | Validación del perfil y meta semanal | 1/1 |
| **Total** | | **8/8** |

Se supera el mínimo de cuatro pruebas E2E solicitado. [Evidencia de Cypress](testing/03-cypress.PNG).

## 8. Calidad del código y compilación

| Comando | Resultado | Evidencia |
| --- | --- | --- |
| `npm run lint` | Sin errores ni advertencias | [ESLint](testing/04-lint.PNG) |
| `npm run build` | Compilación exitosa | [Build](testing/05-build.PNG) |

## 9. Conclusión

Las ejecuciones documentadas registran 76 pruebas unitarias y de integración exitosas, ocho pruebas E2E exitosas y 100% de cobertura instrumentada en las cuatro métricas. El análisis estático y la compilación finalizaron correctamente. Las 23 capturas complementan los resultados automatizados y documentan funcionalidades, adaptación visual y situaciones excepcionales, incorporando las recomendaciones de la evaluación anterior.

Los resultados corresponden a las ejecuciones documentadas y no implican ausencia absoluta de defectos.
