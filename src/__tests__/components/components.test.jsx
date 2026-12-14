/** Pruebas de los componentes de presentación (tarjeta, filtro, mensajes, tabla, encabezado). */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import WorkoutCard from '../../components/WorkoutCard.jsx';
import CategoryFilter from '../../components/CategoryFilter.jsx';
import StatusMessage from '../../components/StatusMessage.jsx';
import ExerciseTable from '../../components/ExerciseTable.jsx';
import Header from '../../components/Header.jsx';
import { renderWithProviders } from '../../test-utils/renderWithProviders.jsx';
import { STORAGE_KEY } from '../../utils/storage.js';

const future = { v7_startTransition: true, v7_relativeSplatPath: true };
const workout = { id: '4', title: 'HIIT quema grasa', durationMinutes: 25, category: 'hiit', level: 'Avanzado' };

describe('WorkoutCard', () => {
  const renderCard = (props) =>
    render(
      <MemoryRouter future={future}>
        <WorkoutCard workout={workout} {...props} />
      </MemoryRouter>,
    );

  test('muestra título, categoría, duración, nivel y enlace al detalle', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'HIIT quema grasa' })).toBeInTheDocument();
    expect(screen.getByText('HIIT')).toBeInTheDocument();
    expect(screen.getByText(/25 min/)).toBeInTheDocument();
    expect(screen.getByText('Nivel: Avanzado')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver detalles de hiit quema grasa/i })).toHaveAttribute(
      'href',
      '/entrenamientos/4',
    );
    expect(screen.queryByText('En mi plan')).not.toBeInTheDocument();
  });

  test('muestra la etiqueta "En mi plan" cuando corresponde', () => {
    renderCard({ inPlan: true });
    expect(screen.getByText('En mi plan')).toBeInTheDocument();
  });
});

describe('CategoryFilter', () => {
  test('marca la categoría activa y avisa el cambio', async () => {
    const onChange = jest.fn();
    render(<CategoryFilter value="todas" onChange={onChange} />);

    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(screen.getByRole('button', { name: 'Fuerza' }));
    expect(onChange).toHaveBeenCalledWith('fuerza');
  });
});

describe('StatusMessage', () => {
  test('muestra el estado de carga', () => {
    render(<StatusMessage type="loading" message="Cargando..." />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando...');
  });

  test('muestra un error con botón para reintentar', async () => {
    const onRetry = jest.fn();
    render(<StatusMessage type="error" message="Falló" onRetry={onRetry} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Falló');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test('sin onRetry no muestra el botón', () => {
    render(<StatusMessage type="error" message="Falló" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

describe('ExerciseTable', () => {
  test('lista ejercicios con series, repeticiones y descanso', () => {
    render(
      <ExerciseTable
        exercises={[
          { name: 'Plancha', sets: 3, reps: '45 seg', restSeconds: 30 },
          { name: 'Trote', sets: 1, reps: '20 min', restSeconds: 0 },
        ]}
      />,
    );

    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(3);
    expect(rows[1]).toHaveTextContent('Plancha345 seg30 s');
    expect(rows[2]).toHaveTextContent('Sin descanso');
  });
});

describe('Header', () => {
  test('muestra la navegación, el contador del plan y "Registrarme" sin perfil', () => {
    renderWithProviders(<Header />);

    expect(screen.getByRole('link', { name: 'Entrenamientos' })).toHaveClass('active');
    expect(screen.getByTestId('plan-count')).toHaveTextContent('0');
    expect(screen.getByRole('link', { name: 'Registrarme' })).toBeInTheDocument();
  });

  test('saluda al usuario registrado y cuenta los entrenamientos del plan', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        profile: { name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal: 3 },
        plan: [{ id: '1', title: 'Carrera continua', category: 'cardio', durationMinutes: 30, sessions: [] }],
      }),
    );
    renderWithProviders(<Header />, { route: '/mi-plan' });

    expect(screen.getByText(/Hola, Sofía/)).toBeInTheDocument();
    expect(screen.getByTestId('plan-count')).toHaveTextContent('1');
    expect(screen.getByRole('link', { name: 'Mi perfil' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Mi plan/ })).toHaveClass('active');
  });
});
