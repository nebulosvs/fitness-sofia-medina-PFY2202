import { http, graphql, HttpResponse } from 'msw';
import { workouts, workoutDetails } from './data.js';

/**
 * Handlers de MSW: simulan todo el backend de la aplicación.
 *  - API REST:    GET /api/workouts y GET /api/workouts/:id
 *  - API GraphQL: query WorkoutDetails(id) en POST /graphql
 */
export const handlers = [
  // REST: lista de entrenamientos (título, duración y categoría).
  http.get('*/api/workouts', () => HttpResponse.json(workouts)),

  // REST: un entrenamiento por id.
  http.get('*/api/workouts/:id', ({ params }) => {
    const workout = workouts.find((item) => item.id === params.id);
    if (!workout) {
      return HttpResponse.json({ message: 'Entrenamiento no encontrado' }, { status: 404 });
    }
    return HttpResponse.json(workout);
  }),

  // GraphQL: ejercicios, repeticiones y calorías de un entrenamiento.
  graphql.query('WorkoutDetails', ({ variables }) => {
    const details = workoutDetails[variables.id];
    if (!details) {
      return HttpResponse.json({
        data: { workoutDetails: null },
        errors: [{ message: 'Entrenamiento no encontrado', extensions: { code: 'NOT_FOUND' } }],
      });
    }
    return HttpResponse.json({ data: { workoutDetails: details } });
  }),
];
