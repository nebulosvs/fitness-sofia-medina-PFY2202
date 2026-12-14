/** Pruebas del PlanProvider y el hook usePlan (estado + localStorage). */
import { act, renderHook } from '@testing-library/react';
import { PlanProvider, usePlan } from '../../context/PlanContext.jsx';
import { STORAGE_KEY } from '../../utils/storage.js';

const wrapper = ({ children }) => <PlanProvider>{children}</PlanProvider>;
const workout = { id: '3', title: 'Yoga para la mañana', category: 'flexibilidad', durationMinutes: 20, level: 'Principiante' };

describe('PlanContext', () => {
  test('usePlan fuera del Provider lanza un error claro', () => {
    // React registra el error en consola; lo silenciamos para mantener limpia la salida.
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow('usePlan debe usarse dentro de <PlanProvider>.');
    consoleError.mockRestore();
  });

  test('agrega, registra sesiones, deshace y quita entrenamientos', () => {
    const { result } = renderHook(() => usePlan(), { wrapper });

    act(() => result.current.addWorkout(workout));
    expect(result.current.isInPlan('3')).toBe(true);

    act(() => result.current.logSession('3'));
    act(() => result.current.logSession('3'));
    expect(result.current.plan[0].sessions).toHaveLength(2);

    act(() => result.current.undoSession('3'));
    expect(result.current.plan[0].sessions).toHaveLength(1);

    act(() => result.current.removeWorkout('3'));
    expect(result.current.isInPlan('3')).toBe(false);
  });

  test('guarda el estado en localStorage y lo recupera al recargar', () => {
    const first = renderHook(() => usePlan(), { wrapper });
    act(() => first.result.current.addWorkout(workout));
    act(() => first.result.current.saveProfile({ name: 'Sofía', goal: 'Ganar fuerza', weeklyGoal: 4 }));
    first.unmount();

    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).plan).toHaveLength(1);

    const second = renderHook(() => usePlan(), { wrapper });
    expect(second.result.current.plan[0].title).toBe('Yoga para la mañana');
    expect(second.result.current.profile.name).toBe('Sofía');
  });
});
