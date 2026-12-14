import { Link, useParams } from 'react-router-dom';
import { getWorkoutById, getWorkoutDetails } from '../api/client.js';
import { useAsync } from '../hooks/useAsync.js';
import { usePlan } from '../context/PlanContext.jsx';
import { categoryLabel, formatDuration } from '../utils/format.js';
import ExerciseTable from '../components/ExerciseTable.jsx';
import StatusMessage from '../components/StatusMessage.jsx';

/** Detalle de un entrenamiento: datos REST + detalles GraphQL (ejercicios y calorías). */
export default function WorkoutDetailPage() {
  const { id } = useParams();
  const { status, data, error, retry } = useAsync(
    () => Promise.all([getWorkoutById(id), getWorkoutDetails(id)]),
    [id],
  );
  const { plan, isInPlan, addWorkout, removeWorkout, logSession } = usePlan();

  const backLink = (
    <Link to="/" className="back-link">
      ← Volver a entrenamientos
    </Link>
  );

  if (status === 'loading') {
    return (
      <section>
        {backLink}
        <StatusMessage type="loading" message="Cargando detalles..." />
      </section>
    );
  }

  if (status === 'error') {
    return (
      <section>
        {backLink}
        {error.status === 404 ? (
          <StatusMessage type="error" message="No encontramos este entrenamiento." />
        ) : (
          <StatusMessage type="error" message="No se pudieron cargar los detalles." onRetry={retry} />
        )}
      </section>
    );
  }

  const [workout, details] = data;
  const inPlan = isInPlan(workout.id);
  const planItem = plan.find((item) => item.id === workout.id);
  const totalSets = details.exercises.reduce((sum, exercise) => sum + exercise.sets, 0);

  return (
    <section>
      {backLink}
      <article className="detail">
        <span className={`badge badge-${workout.category}`}>{categoryLabel(workout.category)}</span>
        <h1>{workout.title}</h1>
        <p className="lead">{details.description}</p>

        <dl className="stats">
          <div>
            <dt>Duración</dt>
            <dd>{formatDuration(workout.durationMinutes)}</dd>
          </div>
          <div>
            <dt>Calorías quemadas</dt>
            <dd>{details.caloriesBurned} kcal</dd>
          </div>
          <div>
            <dt>Nivel</dt>
            <dd>{workout.level}</dd>
          </div>
          <div>
            <dt>Series totales</dt>
            <dd>{totalSets}</dd>
          </div>
        </dl>

        <ExerciseTable exercises={details.exercises} />

        <div className="actions">
          {inPlan ? (
            <>
              <button type="button" className="btn btn-primary" onClick={() => logSession(workout.id)}>
                Registrar sesión completada
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => removeWorkout(workout.id)}>
                Quitar de mi plan
              </button>
              <p className="note" role="status">
                Está en tu plan · Sesiones registradas: {planItem.sessions.length}
              </p>
            </>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => addWorkout(workout)}>
              Agregar a mi plan
            </button>
          )}
        </div>
      </article>
    </section>
  );
}
