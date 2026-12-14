/**
 * Pruebas de integración de la app completa (rutas + contexto + MSW).
 * Simulan el recorrido de un usuario de principio a fin.
 */
import { screen, within } from '@testing-library/react';
import { renderApp } from '../../test-utils/renderWithProviders.jsx';

describe('App (integración)', () => {
  test('lista -> detalle -> agregar al plan -> registrar sesión en Mi plan', async () => {
    const { user } = renderApp('/');

    await screen.findAllByTestId('workout-card');
    await user.click(screen.getByRole('link', { name: /ver detalles de piernas y glúteos/i }));

    expect(await screen.findByRole('heading', { name: 'Piernas y glúteos' })).toBeInTheDocument();
    expect(screen.getByText('380 kcal')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByTestId('plan-count')).toHaveTextContent('1');

    await user.click(screen.getByRole('link', { name: /Mi plan/ }));
    const item = screen.getByTestId('plan-item');
    expect(within(item).getByText('Piernas y glúteos')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Registrar sesión de Piernas y glúteos' }));
    expect(within(item).getByText('Sesiones: 1')).toBeInTheDocument();
    expect(screen.getByTestId('summary-minutes')).toHaveTextContent('50 min');
  });

  test('registro de usuario y saludo en el encabezado', async () => {
    const { user } = renderApp('/');

    await user.click(screen.getByRole('link', { name: 'Registrarme' }));
    await user.type(screen.getByLabelText('Nombre'), 'Sofía');
    await user.selectOptions(screen.getByLabelText('Objetivo'), 'Ganar fuerza');
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }));

    expect(screen.getByText(/Hola, Sofía/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mi perfil' })).toBeInTheDocument();
  });

  test('una ruta inexistente muestra la página 404', async () => {
    const { user } = renderApp('/no-existe');

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: 'Ir a entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos disponibles' })).toBeInTheDocument();
  });
});
