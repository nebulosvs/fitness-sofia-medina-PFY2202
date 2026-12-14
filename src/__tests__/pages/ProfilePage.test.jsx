/** Pruebas del registro de usuario: validación, guardado y edición. */
import { screen } from '@testing-library/react';
import ProfilePage, { validateProfile } from '../../pages/ProfilePage.jsx';
import { renderWithProviders } from '../../test-utils/renderWithProviders.jsx';
import { STORAGE_KEY } from '../../utils/storage.js';

describe('validateProfile', () => {
  test('acepta datos válidos', () => {
    expect(validateProfile({ name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal: '3' })).toEqual({});
  });

  test.each([['0'], ['8'], ['2.5'], ['']])('rechaza la meta semanal "%s"', (weeklyGoal) => {
    expect(validateProfile({ name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal })).toHaveProperty('weeklyGoal');
  });
});

describe('ProfilePage', () => {
  test('muestra errores si el formulario está incompleto', async () => {
    const { user } = renderWithProviders(<ProfilePage />, { route: '/perfil' });

    expect(screen.getByRole('heading', { name: 'Registro' })).toBeInTheDocument();
    await user.clear(screen.getByLabelText('Meta semanal (sesiones)'));
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }));

    expect(screen.getByText('Ingresa tu nombre (mínimo 2 letras).')).toBeInTheDocument();
    expect(screen.getByText('Selecciona un objetivo.')).toBeInTheDocument();
    expect(screen.getByText('La meta semanal debe ser un número entre 1 y 7.')).toBeInTheDocument();
    expect(screen.getByLabelText('Nombre')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('¡Perfil guardado!')).not.toBeInTheDocument();
  });

  test('guarda el perfil en el estado y en localStorage', async () => {
    const { user } = renderWithProviders(<ProfilePage />, { route: '/perfil' });

    await user.type(screen.getByLabelText('Nombre'), '  Sofía  ');
    await user.selectOptions(screen.getByLabelText('Objetivo'), 'Mejorar resistencia');
    await user.clear(screen.getByLabelText('Meta semanal (sesiones)'));
    await user.type(screen.getByLabelText('Meta semanal (sesiones)'), '4');
    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }));

    expect(screen.getByRole('status')).toHaveTextContent('¡Perfil guardado!');
    expect(screen.getByRole('heading', { name: 'Mi perfil' })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).profile).toEqual({
      name: 'Sofía',
      goal: 'Mejorar resistencia',
      weeklyGoal: 4,
    });
  });

  test('carga el perfil guardado y oculta el aviso al editar', async () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ profile: { name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal: 5 }, plan: [] }),
    );
    const { user } = renderWithProviders(<ProfilePage />, { route: '/perfil' });

    expect(screen.getByLabelText('Nombre')).toHaveValue('Sofía');
    expect(screen.getByLabelText('Objetivo')).toHaveValue('Ganar fuerza');
    expect(screen.getByLabelText('Meta semanal (sesiones)')).toHaveValue(5);

    await user.click(screen.getByRole('button', { name: 'Guardar perfil' }));
    expect(screen.getByText('¡Perfil guardado!')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Nombre'), ' M');
    expect(screen.queryByText('¡Perfil guardado!')).not.toBeInTheDocument();
  });
});
