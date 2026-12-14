import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import PropTypes from 'prop-types';
import { actions, initialState, planReducer } from './planReducer.js';
import { loadState, saveState } from '../utils/storage.js';

const PlanContext = createContext(null);

/** Provee el plan y el perfil del usuario a toda la app y los guarda en localStorage. */
export function PlanProvider({ children }) {
  const [state, dispatch] = useReducer(planReducer, initialState, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo(() => {
    const now = () => new Date().toISOString();
    return {
      profile: state.profile,
      plan: state.plan,
      isInPlan: (id) => state.plan.some((item) => item.id === id),
      addWorkout: (workout) => dispatch({ type: actions.ADD_WORKOUT, workout, date: now() }),
      removeWorkout: (id) => dispatch({ type: actions.REMOVE_WORKOUT, id }),
      logSession: (id) => dispatch({ type: actions.LOG_SESSION, id, date: now() }),
      undoSession: (id) => dispatch({ type: actions.UNDO_SESSION, id }),
      saveProfile: (profile) => dispatch({ type: actions.SAVE_PROFILE, profile }),
    };
  }, [state]);

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

PlanProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/** Hook para usar el plan. Falla con un mensaje claro si se usa fuera del Provider. */
export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan debe usarse dentro de <PlanProvider>.');
  }
  return context;
}
