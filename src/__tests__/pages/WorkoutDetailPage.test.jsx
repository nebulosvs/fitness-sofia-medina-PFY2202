/**
 * Pruebas del detalle (flujo de datos REST + GraphQL -> UI) y de las
 * acciones del plan desde el detalle.
 */
import { screen, within } from '@testing-library/react';
import { graphql, http, HttpResponse } from 'msw';
import { server } from '../../mocks/server.js';
import WorkoutDetailPage from '../../pages/WorkoutDetailPage.jsx';
import { renderWithProviders } from '../../test-utils/renderWithProviders.jsx';

const renderDetail = (id) =>
  renderWithProviders(<WorkoutDetailPage />, { route: `/entrenamientos/${id}`, path: '/entrenamientos/:id' });

describe('WorkoutDetailPage', () => {
  test('combina datos REST y GraphQL: duración, calorías, nivel y ejercicios', async () => {
    renderDetail('2');

    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalles...');
    expect(await screen.findByRole('heading', { name: 'Fuerza tren superior' })).toBeInTheDocument();
    expect(screen.getByText('Rutina de pecho, espalda, hombros y brazos con peso libre.')).toBeInTheDocument();
    expect(screen.getByText('45 min')).toBeInTheDocument();
    expect(screen.getByText('280 kcal')).toBeInTheDocument();
    expect(screen.getByText('Intermedio')).toBeInTheDocument();
    expect(screen.getByText('14')).toBeInTheDocument(); // series totales: 4 + 4 + 3 + 3

    const table = screen.getByRole('table', { name: 'Ejercicios' });
    expect(within(table).getAllByRole('row')).toHaveLength(5);
    expect(within(table).getByText('Press de banca')).toBeInTheDocument();
  });

  test('agrega al plan, registra una sesión y quita del plan', async () => {
    const { user } = renderDetail('1');
    await screen.findByRole('heading', { name: 'Carrera continua' });

    await user.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByText(/Está en tu plan · Sesiones registradas: 0/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Registrar sesión completada' }));
    expect(screen.getByText(/Sesiones registradas: 1/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Quitar de mi plan' }));
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument();
  });

  test('muestra "no encontrado" cuando el entrenamiento no existe', async () => {
    renderDetail('999');

    expect(await screen.findByRole('alert')).toHaveTextContent('No encontramos este entrenamiento.');
    expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Volver a entrenamientos/ })).toHaveAttribute('href', '/');
  });

  test('muestra "no encontrado" si solo GraphQL no tiene el entrenamiento', async () => {
    server.use(
      graphql.query('WorkoutDetails', () =>
        HttpResponse.json({ data: null, errors: [{ message: 'x', extensions: { code: 'NOT_FOUND' } }] }),
      ),
    );
    renderDetail('1');

    expect(await screen.findByRole('alert')).toHaveTextContent('No encontramos este entrenamiento.');
  });

  test('si GraphQL falla muestra error y permite reintentar', async () => {
    server.use(graphql.query('WorkoutDetails', () => new HttpResponse(null, { status: 500 }), { once: true }));
    const { user } = renderDetail('3');

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los detalles.');
    await user.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { name: 'Yoga para la mañana' })).toBeInTheDocument();
  });

  test('si la API REST falla también muestra el error', async () => {
    server.use(http.get('*/api/workouts/:id', () => new HttpResponse(null, { status: 500 })));
    renderDetail('3');

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los detalles.');
  });
});
