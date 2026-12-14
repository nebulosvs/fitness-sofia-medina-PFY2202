/**
 * Cliente de la API.
 *  - REST: lista de entrenamientos y un entrenamiento por id.
 *  - GraphQL: detalles (ejercicios, repeticiones y calorías).
 * En desarrollo, en las pruebas y en Cypress, MSW responde estas peticiones.
 */

/** Error con el código HTTP, para distinguir "no encontrado" de otros fallos. */
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const apiUrl = (path) => `${window.location.origin}${path}`;

export const WORKOUT_DETAILS_QUERY = `
  query WorkoutDetails($id: ID!) {
    workoutDetails(id: $id) {
      id
      description
      caloriesBurned
      exercises {
        name
        sets
        reps
        restSeconds
      }
    }
  }
`;

/** GET /api/workouts: lista de entrenamientos disponibles. */
export async function getWorkouts() {
  const response = await fetch(apiUrl('/api/workouts'));
  if (!response.ok) {
    throw new ApiError('No se pudieron cargar los entrenamientos.', response.status);
  }
  return response.json();
}

/** GET /api/workouts/:id: datos generales de un entrenamiento. */
export async function getWorkoutById(id) {
  const response = await fetch(apiUrl(`/api/workouts/${encodeURIComponent(id)}`));
  if (response.status === 404) {
    throw new ApiError('Entrenamiento no encontrado.', 404);
  }
  if (!response.ok) {
    throw new ApiError('No se pudo cargar el entrenamiento.', response.status);
  }
  return response.json();
}

/** POST /graphql (query WorkoutDetails): ejercicios, repeticiones y calorías. */
export async function getWorkoutDetails(id) {
  const response = await fetch(apiUrl('/graphql'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'WorkoutDetails',
      query: WORKOUT_DETAILS_QUERY,
      variables: { id },
    }),
  });
  if (!response.ok) {
    throw new ApiError('No se pudieron cargar los detalles del entrenamiento.', response.status);
  }
  const { data, errors } = await response.json();
  if (errors && errors.length > 0) {
    const notFound = errors[0].extensions?.code === 'NOT_FOUND';
    throw new ApiError(errors[0].message, notFound ? 404 : 500);
  }
  return data.workoutDetails;
}
