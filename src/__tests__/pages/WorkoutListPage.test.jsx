/**
 * Pruebas de la página de lista (flujo de datos REST -> UI).
 * Verifica carga, búsqueda, filtro por categoría, lista vacía y error con reintento.
 */
import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server.js';
import WorkoutListPage from '../../pages/WorkoutListPage.jsx';
import { renderWithProviders } from '../../test-utils/renderWithProviders.jsx';
import { STORAGE_KEY } from '../../utils/storage.js';

describe('WorkoutListPage', () => {
  test('muestra "Cargando" y luego los entrenamientos de la API REST', async () => {
    renderWithProviders(<WorkoutListPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...');
    expect(await screen.findAllByTestId('workout-card')).toHaveLength(8);
    expect(screen.getByText('Mostrando 8 de 8 entrenamientos')).toBeInTheDocument();
  });

  test('filtra por categoría', async () => {
    const { user } = renderWithProviders(<WorkoutListPage />);
    await screen.findAllByTestId('workout-card');

    await user.click(screen.getByRole('button', { name: 'Cardio' }));

    const cards = screen.getAllByTestId('workout-card');
    expect(cards).toHaveLength(2);
    cards.forEach((card) => expect(within(card).getByText('Cardio')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('busca por título y muestra un mensaje si no hay resultados', async () => {
    const { user } = renderWithProviders(<WorkoutListPage />);
    await screen.findAllByTestId('workout-card');

    await user.type(screen.getByLabelText('Buscar entrenamiento'), 'yoga');
    expect(screen.getAllByTestId('workout-card')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Yoga para la mañana' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Fuerza' }));
    expect(screen.queryByTestId('workout-card')).not.toBeInTheDocument();
    expect(screen.getByText('No hay entrenamientos que coincidan con tu búsqueda.')).toBeInTheDocument();
  });

  test('marca los entrenamientos que ya están en el plan', async () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ plan: [{ id: '2', title: 'Fuerza tren superior', category: 'fuerza', durationMinutes: 45, sessions: [] }] }),
    );
    renderWithProviders(<WorkoutListPage />);

    const cards = await screen.findAllByTestId('workout-card');
    expect(within(cards[1]).getByText('En mi plan')).toBeInTheDocument();
    expect(screen.getAllByText('En mi plan')).toHaveLength(1);
  });

  test('muestra un error y se recupera al reintentar', async () => {
    server.use(http.get('*/api/workouts', () => new HttpResponse(null, { status: 500 }), { once: true }));
    const { user } = renderWithProviders(<WorkoutListPage />);

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los entrenamientos.');

    await user.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findAllByTestId('workout-card')).toHaveLength(8);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
