/** Utilidades de formato y cálculo usadas por la interfaz. */

export const CATEGORIES = [
  { value: 'todas', label: 'Todas' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'fuerza', label: 'Fuerza' },
  { value: 'flexibilidad', label: 'Flexibilidad' },
  { value: 'hiit', label: 'HIIT' },
];

/** Devuelve el nombre visible de una categoría ("cardio" -> "Cardio"). */
export function categoryLabel(value) {
  const category = CATEGORIES.find((item) => item.value === value);
  return category ? category.label : value;
}

/** Formatea minutos: 45 -> "45 min", 90 -> "1 h 30 min", 60 -> "1 h". */
export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Formatea una fecha ISO en formato chileno (dd-mm-aaaa). */
export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('es-CL', { timeZone: 'UTC' });
}

/** Filtra entrenamientos por categoría y por texto en el título (sin tildes ni mayúsculas). */
export function filterWorkouts(workouts, { category = 'todas', search = '' } = {}) {
  const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const term = normalize(search.trim());
  return workouts.filter((workout) => {
    const matchesCategory = category === 'todas' || workout.category === category;
    const matchesSearch = term === '' || normalize(workout.title).includes(term);
    return matchesCategory && matchesSearch;
  });
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Resumen del plan: entrenamientos, sesiones totales, minutos y sesiones de los últimos 7 días. */
export function planSummary(plan, now = new Date()) {
  return plan.reduce(
    (summary, item) => {
      const recent = item.sessions.filter((date) => now - new Date(date) < 7 * DAY_MS).length;
      return {
        workouts: summary.workouts + 1,
        sessions: summary.sessions + item.sessions.length,
        minutes: summary.minutes + item.sessions.length * item.durationMinutes,
        sessionsThisWeek: summary.sessionsThisWeek + recent,
      };
    },
    { workouts: 0, sessions: 0, minutes: 0, sessionsThisWeek: 0 },
  );
}
