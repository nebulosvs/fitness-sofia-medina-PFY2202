import { Link } from 'react-router-dom';
import { usePlan } from '../context/PlanContext.jsx';
import { categoryLabel, formatDate, formatDuration, planSummary } from '../utils/format.js';

/** "Mi plan": entrenamientos que el usuario sigue, con registro de sesiones y progreso. */
export default function MyPlanPage() {
  const { plan, profile, logSession, undoSession, removeWorkout } = usePlan();

  if (plan.length === 0) {
    return (
      <section>
        <h1>Mi plan</h1>
        <p className="empty">Tu plan está vacío. Agrega entrenamientos para empezar a registrar tu avance.</p>
        <Link to="/" className="btn btn-primary">
          Explorar entrenamientos
        </Link>
      </section>
    );
  }

  const summary = planSummary(plan);
  const weeklyGoal = profile?.weeklyGoal;

  return (
    <section>
      <h1>Mi plan</h1>

      <dl className="stats" aria-label="Resumen del plan">
        <div>
          <dt>Entrenamientos</dt>
          <dd data-testid="summary-workouts">{summary.workouts}</dd>
        </div>
        <div>
          <dt>Sesiones registradas</dt>
          <dd data-testid="summary-sessions">{summary.sessions}</dd>
        </div>
        <div>
          <dt>Tiempo entrenado</dt>
          <dd data-testid="summary-minutes">{formatDuration(summary.minutes)}</dd>
        </div>
      </dl>

      {weeklyGoal ? (
        <div className="goal">
          <label htmlFor="weekly-goal">
            Meta semanal: {Math.min(summary.sessionsThisWeek, weeklyGoal)} de {weeklyGoal} sesiones
          </label>
          <progress id="weekly-goal" max={weeklyGoal} value={Math.min(summary.sessionsThisWeek, weeklyGoal)} />
          {summary.sessionsThisWeek >= weeklyGoal && <p className="success">¡Cumpliste tu meta semanal! 🎉</p>}
        </div>
      ) : (
        <p className="note">
          <Link to="/perfil">Regístrate</Link> para definir una meta semanal de sesiones.
        </p>
      )}

      <ul className="plan-list">
        {plan.map((item) => (
          <li key={item.id} className="plan-item" data-testid="plan-item">
            <div>
              <h2 className="card-title">
                <Link to={`/entrenamientos/${item.id}`}>{item.title}</Link>
              </h2>
              <p className="card-meta">
                <span className={`badge badge-${item.category}`}>{categoryLabel(item.category)}</span>
                <span>{formatDuration(item.durationMinutes)}</span>
                <span>Sesiones: {item.sessions.length}</span>
                {item.sessions.length > 0 && (
                  <span>Última: {formatDate(item.sessions[item.sessions.length - 1])}</span>
                )}
              </p>
            </div>
            <div className="actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => logSession(item.id)}
                aria-label={`Registrar sesión de ${item.title}`}
              >
                Registrar sesión
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => undoSession(item.id)}
                disabled={item.sessions.length === 0}
                aria-label={`Deshacer última sesión de ${item.title}`}
              >
                Deshacer
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => removeWorkout(item.id)}
                aria-label={`Quitar ${item.title} del plan`}
              >
                Quitar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
