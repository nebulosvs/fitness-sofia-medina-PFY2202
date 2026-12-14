/** Pruebas de las funciones puras de formato, filtro y resumen. */
import { categoryLabel, filterWorkouts, formatDate, formatDuration, planSummary } from '../../utils/format.js';
import { workouts } from '../../mocks/data.js';

describe('categoryLabel', () => {
  test('devuelve el nombre visible de la categoría', () => {
    expect(categoryLabel('hiit')).toBe('HIIT');
    expect(categoryLabel('fuerza')).toBe('Fuerza');
  });

  test('devuelve el valor original si la categoría no existe', () => {
    expect(categoryLabel('natacion')).toBe('natacion');
  });
});

describe('formatDuration', () => {
  test.each([
    [30, '30 min'],
    [60, '1 h'],
    [90, '1 h 30 min'],
    [125, '2 h 5 min'],
  ])('%i minutos se muestran como "%s"', (minutes, expected) => {
    expect(formatDuration(minutes)).toBe(expected);
  });
});

describe('formatDate', () => {
  test('formatea en estilo chileno', () => {
    expect(formatDate('2026-12-05T10:00:00.000Z')).toBe('05-12-2026');
  });
});

describe('filterWorkouts', () => {
  test('sin filtros devuelve todo', () => {
    expect(filterWorkouts(workouts)).toHaveLength(8);
  });

  test('filtra por categoría', () => {
    const result = filterWorkouts(workouts, { category: 'fuerza' });
    expect(result.map((w) => w.title)).toEqual(['Fuerza tren superior', 'Piernas y glúteos', 'Core y abdominales']);
  });

  test('busca por título sin importar tildes ni mayúsculas', () => {
    expect(filterWorkouts(workouts, { search: '  GLUTEOS ' })).toHaveLength(1);
    expect(filterWorkouts(workouts, { search: 'mañana' })[0].title).toBe('Yoga para la mañana');
  });

  test('combina categoría y búsqueda', () => {
    expect(filterWorkouts(workouts, { category: 'cardio', search: 'yoga' })).toEqual([]);
  });
});

describe('planSummary', () => {
  const now = new Date('2026-12-12T12:00:00.000Z');

  test('con un plan vacío todo es cero', () => {
    expect(planSummary([], now)).toEqual({ workouts: 0, sessions: 0, minutes: 0, sessionsThisWeek: 0 });
  });

  test('suma sesiones, minutos y sesiones de los últimos 7 días', () => {
    const plan = [
      { id: '1', durationMinutes: 30, sessions: ['2026-12-11T10:00:00.000Z', '2026-11-01T10:00:00.000Z'] },
      { id: '2', durationMinutes: 45, sessions: ['2026-12-10T10:00:00.000Z'] },
      { id: '3', durationMinutes: 20, sessions: [] },
    ];

    expect(planSummary(plan, now)).toEqual({ workouts: 3, sessions: 3, minutes: 105, sessionsThisWeek: 2 });
  });

  test('usa la fecha actual por defecto', () => {
    const plan = [{ id: '1', durationMinutes: 10, sessions: [new Date().toISOString()] }];
    expect(planSummary(plan).sessionsThisWeek).toBe(1);
  });
});
