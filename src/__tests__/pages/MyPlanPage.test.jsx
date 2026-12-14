/** Pruebas de "Mi plan": estado vacío, resumen, registro de sesiones y meta semanal. */
import { screen, within } from '@testing-library/react';
import MyPlanPage from '../../pages/MyPlanPage.jsx';
import { renderWithProviders } from '../../test-utils/renderWithProviders.jsx';
import { STORAGE_KEY } from '../../utils/storage.js';

const today = new Date().toISOString();
const seed = (state) => window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
const item = (id, title, durationMinutes, sessions = []) => ({ id, title, category: 'fuerza', durationMinutes, sessions });

describe('MyPlanPage', () => {
  test('sin entrenamientos muestra el estado vacío', () => {
    renderWithProviders(<MyPlanPage />, { route: '/mi-plan' });

    expect(screen.getByText(/Tu plan está vacío/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explorar entrenamientos' })).toHaveAttribute('href', '/');
  });

  test('muestra el resumen y pide registro si no hay perfil', () => {
    seed({ plan: [item('2', 'Fuerza tren superior', 45, ['2026-12-01T10:00:00.000Z']), item('8', 'Core y abdominales', 30)] });
    renderWithProviders(<MyPlanPage />, { route: '/mi-plan' });

    expect(screen.getByTestId('summary-workouts')).toHaveTextContent('2');
    expect(screen.getByTestId('summary-sessions')).toHaveTextContent('1');
    expect(screen.getByTestId('summary-minutes')).toHaveTextContent('45 min');
    expect(screen.getByText(/Última: 01-12-2026/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Regístrate' })).toHaveAttribute('href', '/perfil');
  });

  test('registra, deshace sesiones y quita entrenamientos', async () => {
    seed({ plan: [item('2', 'Fuerza tren superior', 45), item('8', 'Core y abdominales', 30)] });
    const { user } = renderWithProviders(<MyPlanPage />, { route: '/mi-plan' });

    const undo = screen.getByRole('button', { name: 'Deshacer última sesión de Fuerza tren superior' });
    expect(undo).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Registrar sesión de Fuerza tren superior' }));
    await user.click(screen.getByRole('button', { name: 'Registrar sesión de Fuerza tren superior' }));
    const [first] = screen.getAllByTestId('plan-item');
    expect(within(first).getByText('Sesiones: 2')).toBeInTheDocument();
    expect(screen.getByTestId('summary-minutes')).toHaveTextContent('1 h 30 min');

    await user.click(undo);
    expect(within(first).getByText('Sesiones: 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Quitar Core y abdominales del plan' }));
    expect(screen.getAllByTestId('plan-item')).toHaveLength(1);
  });

  test('muestra el avance de la meta semanal y la felicitación al cumplirla', async () => {
    seed({
      profile: { name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal: 2 },
      plan: [item('2', 'Fuerza tren superior', 45, [today])],
    });
    const { user } = renderWithProviders(<MyPlanPage />, { route: '/mi-plan' });

    expect(screen.getByText('Meta semanal: 1 de 2 sesiones')).toBeInTheDocument();
    expect(screen.queryByText(/Cumpliste tu meta semanal/)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Registrar sesión de Fuerza tren superior' }));
    await user.click(screen.getByRole('button', { name: 'Registrar sesión de Fuerza tren superior' }));

    expect(screen.getByText('Meta semanal: 2 de 2 sesiones')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '2');
    expect(screen.getByText(/Cumpliste tu meta semanal/)).toBeInTheDocument();
  });
});
