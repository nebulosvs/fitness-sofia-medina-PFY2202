/**
 * Datos de ejemplo que usan los mocks de la API REST y GraphQL.
 * Se comparten entre el navegador (MSW worker) y las pruebas (MSW server).
 */

/** Datos "REST": información general de cada entrenamiento. */
export const workouts = [
  { id: '1', title: 'Carrera continua', durationMinutes: 30, category: 'cardio', level: 'Principiante' },
  { id: '2', title: 'Fuerza tren superior', durationMinutes: 45, category: 'fuerza', level: 'Intermedio' },
  { id: '3', title: 'Yoga para la mañana', durationMinutes: 20, category: 'flexibilidad', level: 'Principiante' },
  { id: '4', title: 'HIIT quema grasa', durationMinutes: 25, category: 'hiit', level: 'Avanzado' },
  { id: '5', title: 'Bicicleta en intervalos', durationMinutes: 40, category: 'cardio', level: 'Intermedio' },
  { id: '6', title: 'Piernas y glúteos', durationMinutes: 50, category: 'fuerza', level: 'Avanzado' },
  { id: '7', title: 'Estiramiento completo', durationMinutes: 15, category: 'flexibilidad', level: 'Principiante' },
  { id: '8', title: 'Core y abdominales', durationMinutes: 30, category: 'fuerza', level: 'Intermedio' },
];

/** Datos "GraphQL": detalles adicionales de cada entrenamiento. */
export const workoutDetails = {
  1: {
    id: '1',
    description: 'Trote suave y constante para mejorar la resistencia aeróbica.',
    caloriesBurned: 300,
    exercises: [
      { name: 'Calentamiento caminando', sets: 1, reps: '5 min', restSeconds: 0 },
      { name: 'Trote continuo', sets: 1, reps: '20 min', restSeconds: 0 },
      { name: 'Vuelta a la calma', sets: 1, reps: '5 min', restSeconds: 0 },
    ],
  },
  2: {
    id: '2',
    description: 'Rutina de pecho, espalda, hombros y brazos con peso libre.',
    caloriesBurned: 280,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: '10', restSeconds: 90 },
      { name: 'Remo con mancuerna', sets: 4, reps: '12', restSeconds: 60 },
      { name: 'Press militar', sets: 3, reps: '10', restSeconds: 60 },
      { name: 'Curl de bíceps', sets: 3, reps: '12', restSeconds: 45 },
    ],
  },
  3: {
    id: '3',
    description: 'Secuencia suave de posturas para despertar el cuerpo.',
    caloriesBurned: 90,
    exercises: [
      { name: 'Saludo al sol', sets: 3, reps: '1 ciclo', restSeconds: 15 },
      { name: 'Perro boca abajo', sets: 2, reps: '45 seg', restSeconds: 15 },
      { name: 'Postura del niño', sets: 2, reps: '60 seg', restSeconds: 0 },
    ],
  },
  4: {
    id: '4',
    description: 'Intervalos de alta intensidad con descansos cortos.',
    caloriesBurned: 350,
    exercises: [
      { name: 'Burpees', sets: 4, reps: '15', restSeconds: 30 },
      { name: 'Saltos de tijera', sets: 4, reps: '40 seg', restSeconds: 20 },
      { name: 'Escaladores', sets: 4, reps: '30 seg', restSeconds: 20 },
      { name: 'Sentadillas con salto', sets: 4, reps: '12', restSeconds: 30 },
    ],
  },
  5: {
    id: '5',
    description: 'Pedaleo alternando ritmo suave y sprints.',
    caloriesBurned: 400,
    exercises: [
      { name: 'Pedaleo suave', sets: 1, reps: '10 min', restSeconds: 0 },
      { name: 'Sprint', sets: 8, reps: '1 min', restSeconds: 90 },
      { name: 'Enfriamiento', sets: 1, reps: '5 min', restSeconds: 0 },
    ],
  },
  6: {
    id: '6',
    description: 'Trabajo de fuerza enfocado en piernas y glúteos.',
    caloriesBurned: 380,
    exercises: [
      { name: 'Sentadilla con barra', sets: 4, reps: '8', restSeconds: 120 },
      { name: 'Peso muerto rumano', sets: 4, reps: '10', restSeconds: 90 },
      { name: 'Zancadas', sets: 3, reps: '12', restSeconds: 60 },
      { name: 'Hip thrust', sets: 3, reps: '12', restSeconds: 60 },
    ],
  },
  7: {
    id: '7',
    description: 'Estiramientos de todo el cuerpo para mejorar la movilidad.',
    caloriesBurned: 60,
    exercises: [
      { name: 'Estiramiento de isquiotibiales', sets: 2, reps: '30 seg', restSeconds: 10 },
      { name: 'Estiramiento de cuádriceps', sets: 2, reps: '30 seg', restSeconds: 10 },
      { name: 'Apertura de pecho', sets: 2, reps: '30 seg', restSeconds: 10 },
    ],
  },
  8: {
    id: '8',
    description: 'Fortalecimiento del abdomen y la zona lumbar.',
    caloriesBurned: 200,
    exercises: [
      { name: 'Plancha', sets: 3, reps: '45 seg', restSeconds: 30 },
      { name: 'Crunch abdominal', sets: 3, reps: '20', restSeconds: 30 },
      { name: 'Elevación de piernas', sets: 3, reps: '15', restSeconds: 30 },
      { name: 'Superman', sets: 3, reps: '12', restSeconds: 30 },
    ],
  },
};
