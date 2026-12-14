/**
 * Reducer del plan de entrenamiento y del perfil del usuario.
 * Es una función pura, así que se prueba de forma aislada.
 */

export const initialState = {
  profile: null,
  plan: [],
};

export const actions = {
  ADD_WORKOUT: 'ADD_WORKOUT',
  REMOVE_WORKOUT: 'REMOVE_WORKOUT',
  LOG_SESSION: 'LOG_SESSION',
  UNDO_SESSION: 'UNDO_SESSION',
  SAVE_PROFILE: 'SAVE_PROFILE',
};

export function planReducer(state, action) {
  switch (action.type) {
    case actions.ADD_WORKOUT: {
      const { id, title, category, durationMinutes } = action.workout;
      if (state.plan.some((item) => item.id === id)) return state;
      return {
        ...state,
        plan: [...state.plan, { id, title, category, durationMinutes, addedAt: action.date, sessions: [] }],
      };
    }
    case actions.REMOVE_WORKOUT:
      return { ...state, plan: state.plan.filter((item) => item.id !== action.id) };
    case actions.LOG_SESSION:
      return {
        ...state,
        plan: state.plan.map((item) =>
          item.id === action.id ? { ...item, sessions: [...item.sessions, action.date] } : item,
        ),
      };
    case actions.UNDO_SESSION:
      return {
        ...state,
        plan: state.plan.map((item) =>
          item.id === action.id ? { ...item, sessions: item.sessions.slice(0, -1) } : item,
        ),
      };
    case actions.SAVE_PROFILE:
      return { ...state, profile: action.profile };
    default:
      return state;
  }
}
