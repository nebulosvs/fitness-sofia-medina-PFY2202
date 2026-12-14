/**
 * Pruebas del cliente de API (REST + GraphQL).
 * MSW responde con los handlers de src/mocks/handlers.js; cada caso de error
 * reemplaza el handler con server.use() solo para esa prueba.
 */
import { graphql, http, HttpResponse } from 'msw';
import { server } from '../../mocks/server.js';
import { ApiError, getWorkoutById, getWorkoutDetails, getWorkouts } from '../../api/client.js';

describe('API REST: getWorkouts', () => {
  test('devuelve la lista con título, duración y categoría', async () => {
    const workouts = await getWorkouts();

    expect(workouts).toHaveLength(8);
    expect(workouts[0]).toEqual(
      expect.objectContaining({ title: 'Carrera continua', durationMinutes: 30, category: 'cardio' }),
    );
  });

  test('lanza ApiError con el código HTTP cuando el servidor falla', async () => {
    server.use(http.get('*/api/workouts', () => new HttpResponse(null, { status: 500 })));

    await expect(getWorkouts()).rejects.toMatchObject({
      name: 'ApiError',
      status: 500,
      message: 'No se pudieron cargar los entrenamientos.',
    });
  });
});

describe('API REST: getWorkoutById', () => {
  test('devuelve un entrenamiento por id', async () => {
    await expect(getWorkoutById('2')).resolves.toMatchObject({ id: '2', title: 'Fuerza tren superior' });
  });

  test('lanza ApiError 404 si el entrenamiento no existe', async () => {
    const error = await getWorkoutById('999').catch((err) => err);

    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(404);
  });

  test('lanza ApiError con otros errores del servidor', async () => {
    server.use(http.get('*/api/workouts/:id', () => new HttpResponse(null, { status: 503 })));

    await expect(getWorkoutById('1')).rejects.toMatchObject({ status: 503 });
  });
});

describe('API GraphQL: getWorkoutDetails', () => {
  test('envía la query WorkoutDetails con el id y devuelve ejercicios y calorías', async () => {
    let receivedVariables;
    server.use(
      graphql.query('WorkoutDetails', ({ variables }) => {
        receivedVariables = variables;
        return HttpResponse.json({
          data: {
            workoutDetails: {
              id: '4',
              description: 'Prueba',
              caloriesBurned: 350,
              exercises: [{ name: 'Burpees', sets: 4, reps: '15', restSeconds: 30 }],
            },
          },
        });
      }),
    );

    const details = await getWorkoutDetails('4');

    expect(receivedVariables).toEqual({ id: '4' });
    expect(details.caloriesBurned).toBe(350);
    expect(details.exercises[0]).toEqual({ name: 'Burpees', sets: 4, reps: '15', restSeconds: 30 });
  });

  test('usa los datos mock por defecto', async () => {
    const details = await getWorkoutDetails('1');

    expect(details.exercises).toHaveLength(3);
    expect(details.caloriesBurned).toBe(300);
  });

  test('convierte el error NOT_FOUND de GraphQL en ApiError 404', async () => {
    await expect(getWorkoutDetails('999')).rejects.toMatchObject({
      status: 404,
      message: 'Entrenamiento no encontrado',
    });
  });

  test('convierte otros errores de GraphQL en ApiError 500', async () => {
    server.use(
      graphql.query('WorkoutDetails', () =>
        HttpResponse.json({ data: null, errors: [{ message: 'Error interno' }] }),
      ),
    );

    await expect(getWorkoutDetails('1')).rejects.toMatchObject({ status: 500, message: 'Error interno' });
  });

  test('lanza ApiError si la respuesta HTTP no es exitosa', async () => {
    server.use(graphql.query('WorkoutDetails', () => new HttpResponse(null, { status: 500 })));

    await expect(getWorkoutDetails('1')).rejects.toMatchObject({ status: 500 });
  });
});
