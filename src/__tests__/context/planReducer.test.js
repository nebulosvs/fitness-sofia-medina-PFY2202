/** Pruebas del reducer del plan (función pura, sin React). */
import { actions, initialState, planReducer } from '../../context/planReducer.js';

const workout = { id: '1', title: 'Carrera continua', category: 'cardio', durationMinutes: 30, level: 'Principiante' };
const date = '2026-12-12T10:00:00.000Z';

describe('planReducer', () => {
  test('ADD_WORKOUT agrega el entrenamiento sin sesiones', () => {
    const state = planReducer(initialState, { type: actions.ADD_WORKOUT, workout, date });

    expect(state.plan).toEqual([
      { id: '1', title: 'Carrera continua', category: 'cardio', durationMinutes: 30, addedAt: date, sessions: [] },
    ]);
  });

  test('ADD_WORKOUT no duplica un entrenamiento que ya está', () => {
    const once = planReducer(initialState, { type: actions.ADD_WORKOUT, workout, date });
    const twice = planReducer(once, { type: actions.ADD_WORKOUT, workout, date });

    expect(twice).toBe(once);
  });

  test('LOG_SESSION y UNDO_SESSION registran y deshacen sesiones solo del entrenamiento indicado', () => {
    let state = planReducer(initialState, { type: actions.ADD_WORKOUT, workout, date });
    state = planReducer(state, { type: actions.ADD_WORKOUT, workout: { ...workout, id: '2' }, date });
    state = planReducer(state, { type: actions.LOG_SESSION, id: '1', date });
    state = planReducer(state, { type: actions.LOG_SESSION, id: '1', date: '2026-12-13T10:00:00.000Z' });

    expect(state.plan[0].sessions).toHaveLength(2);
    expect(state.plan[1].sessions).toHaveLength(0);

    state = planReducer(state, { type: actions.UNDO_SESSION, id: '1' });
    expect(state.plan[0].sessions).toEqual([date]);
    expect(state.plan[1].sessions).toEqual([]);
  });

  test('REMOVE_WORKOUT quita el entrenamiento', () => {
    const added = planReducer(initialState, { type: actions.ADD_WORKOUT, workout, date });
    expect(planReducer(added, { type: actions.REMOVE_WORKOUT, id: '1' }).plan).toEqual([]);
  });

  test('SAVE_PROFILE guarda el perfil', () => {
    const profile = { name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal: 3 };
    expect(planReducer(initialState, { type: actions.SAVE_PROFILE, profile }).profile).toEqual(profile);
  });

  test('una acción desconocida no cambia el estado', () => {
    expect(planReducer(initialState, { type: 'OTRA' })).toBe(initialState);
  });
});
