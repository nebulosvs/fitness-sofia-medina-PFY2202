import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PlanProvider } from '../context/PlanContext.jsx';
import App from '../App.jsx';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };

/**
 * Renderiza un elemento con Router y PlanProvider.
 * - route: URL inicial.
 * - path: patrón de ruta (para páginas con parámetros, ej: /entrenamientos/:id).
 */
export function renderWithProviders(ui, { route = '/', path } = {}) {
  const user = userEvent.setup();
  const content = path ? (
    <Routes>
      <Route path={path} element={ui} />
    </Routes>
  ) : (
    ui
  );
  const result = render(
    <MemoryRouter initialEntries={[route]} future={future}>
      <PlanProvider>{content}</PlanProvider>
    </MemoryRouter>,
  );
  return { user, ...result };
}

/** Renderiza la aplicación completa en una ruta (pruebas de integración). */
export function renderApp(route = '/') {
  return renderWithProviders(<App />, { route });
}
